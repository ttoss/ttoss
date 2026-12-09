# @ttoss/oauth-client

Reusable client for connecting a ttoss app to third-party OAuth 2.0 providers
(TikTok, Instagram, YouTube, Google, …). It covers building the authorization
URL, exchanging the callback code, and keeping access tokens fresh through lazy
and scheduled refresh. The client is **ORM- and storage-agnostic**: it operates
on plain token objects and delegates persistence to you, so it works with
Sequelize, Prisma, or anything else.

See the [OAuth Client guideline](https://ttoss.dev/docs/engineering/guidelines/oauth-third-party-client)
for the full end-to-end pattern (endpoints, scheduled jobs, internal token access).

## Install

```bash
pnpm add @ttoss/oauth-client
```

## Generic core

`createOAuthClient` builds a client for any provider. Parameter-name overrides
absorb providers that deviate from RFC 6749.

```typescript
import { createOAuthClient } from '@ttoss/oauth-client';

import {
  createOAuthClient,
  generatePkce,
  generateState,
} from '@ttoss/oauth-client';

const client = createOAuthClient({
  authorizationUrl: 'https://provider.example/authorize',
  tokenUrl: 'https://provider.example/token',
  revocationUrl: 'https://provider.example/revoke', // optional, RFC 7009
  clientId: process.env.CLIENT_ID!,
  clientSecret: process.env.CLIENT_SECRET!,
});

// 1. Redirect the user to the provider. Persist `state` and `codeVerifier`
//    (single use, short TTL) and check `state` on the callback.
const state = generateState();
const { codeVerifier, codeChallenge } = generatePkce();
const url = client.buildAuthUrl({
  redirectUri: 'https://app.example/callback',
  scope: ['read', 'write'],
  state,
  codeChallenge,
});

// 2. Exchange the callback code for tokens
const tokens = await client.exchangeCode({
  code,
  redirectUri: 'https://app.example/callback',
  codeVerifier,
});
```

`exchangeCode` sends `redirect_uri` only when given `redirectUri`, which must
be the one the authorization request carried. Omit it for a code whose
authorization request named none, such as a GitHub App installation callback:
GitHub refuses a `redirect_uri` the code was not issued for.

`extraParams` on `buildAuthUrl` adds provider-specific query parameters; a
standard parameter (`client_id`, `response_type`, `redirect_uri`, `scope`,
`state`, the PKCE pair) always wins over one of the same name. An empty or
absent `scope` sends no `scope` parameter, so an `extraParams` scope then goes
out as given.

### Provider options

| Option                    | Default              | Purpose                                                                                  |
| ------------------------- | -------------------- | ---------------------------------------------------------------------------------------- |
| `tokenEndpointAuthMethod` | `client_secret_post` | `client_secret_basic` sends the credentials in a Basic header; `none` is a public client |
| `clientSecret`            | —                    | Required unless `tokenEndpointAuthMethod` is `none`                                      |
| `revocationUrl`           | —                    | Enables `revokeToken`                                                                    |
| `fetch`                   | global `fetch`       | Pass a guarded `fetch` when tenants configure the endpoints                              |
| `maxResponseBytes`        | 1 MiB                | Largest token endpoint answer read                                                       |

### Token responses and errors

`TokenResponse` is `{ accessToken, refreshToken, expiresIn, scope, raw }`.
`refreshToken`, `expiresIn` and `scope` are `null` when the provider does not
send them; keep the stored refresh token when none comes back. JSON and
form-encoded answers are both read.

Every endpoint failure throws `OAuthTokenError` with `status`, and the RFC 6749
`error` and `description` when the provider sent them. A `4xx` means the grant
was refused (e.g. `invalid_grant`: reconnect the user); a `5xx` means the
provider is unavailable (retry later). An answer carrying `error` with a `200`,
as GitHub sends, or without an `access_token`, is a failure too.

```typescript
import { OAuthTokenError } from '@ttoss/oauth-client';

try {
  await client.refreshAccessToken(refreshToken);
} catch (error) {
  if (error instanceof OAuthTokenError && error.status < 500) {
    await disconnect(connection);
  }
  throw error;
}
```

## Provider presets

Presets pre-configure a provider's quirks. TikTok, for example, names the client
id `client_key` and uses comma-separated scopes — the preset encodes both.

```typescript
import { createTikTokClient } from '@ttoss/oauth-client';

const tiktok = createTikTokClient({
  clientKey: process.env.TIKTOK_CLIENT_KEY!,
  clientSecret: process.env.TIKTOK_CLIENT_SECRET!,
});
```

Adding a provider is one new preset over the same core; nothing else changes.

## Keeping tokens fresh

`getValidToken` returns a usable access token, refreshing first if it expires
within `refreshWindowMs` (default 2h). `onRefresh` receives the new tokens so you
can persist them.

```typescript
const accessToken = await client.getValidToken(record, {
  onRefresh: async (updated) => {
    await saveToken(record.id, updated);
  },
});
```

`findExpiringTokens` powers a scheduled job that proactively refreshes tokens
expiring within a wider window (default 6h), keeping connections alive for
inactive users.

```typescript
import { findExpiringTokens } from '@ttoss/oauth-client';

const expiring = findExpiringTokens(await loadAllTokens());
await Promise.all(expiring.map(refreshOne));
```

## Encryption at rest

Access and refresh tokens are credentials — **encrypt them at rest**. The package
stays encryption-agnostic and works with plaintext records; encrypt at the
storage boundary with [`@ttoss/auth-core`](https://ttoss.dev/docs/modules/packages/auth-core):

```typescript
import { decryptValue, encryptValue } from '@ttoss/auth-core';

const KEY = process.env.TOKEN_ENCRYPTION_KEY!; // from generateEncryptionKey()

const accessToken = await client.getValidToken(
  {
    accessToken: decryptValue({ ciphertext: row.accessToken, key: KEY }),
    refreshToken: decryptValue({ ciphertext: row.refreshToken, key: KEY }),
    accessTokenExpiresAt: row.accessTokenExpiresAt,
  },
  {
    onRefresh: async (updated) => {
      await row.update({
        accessToken: encryptValue({ plaintext: updated.accessToken, key: KEY }),
        ...(updated.refreshToken && {
          refreshToken: encryptValue({
            plaintext: updated.refreshToken,
            key: KEY,
          }),
        }),
        ...(updated.expiresIn !== null && {
          accessTokenExpiresAt: new Date(Date.now() + updated.expiresIn * 1000),
        }),
      });
    },
  }
);
```

## Tenant-configured endpoints

When a tenant chooses the authorization server, its token and revocation URLs are tenant-supplied: pass a guarded `fetch`, such as `egressFetch` from [`@ttoss/egress`](https://ttoss.dev/docs/modules/packages/egress), so each request reaches the public internet only, checked on every redirect hop and again at connect:

```ts
import { egressFetch } from '@ttoss/egress';

const client = createOAuthClient({
  ...provider,
  fetch: egressFetch({ noun: 'Token endpoint' }),
});
```

`fetch` is typed `OAuthFetch`, the part of `fetch` the client uses, so the global `fetch` and `egressFetch` both fit without a cast. This package does not depend on `@ttoss/egress`.

## API

| Export                                 | Purpose                                                          |
| -------------------------------------- | ---------------------------------------------------------------- |
| `createOAuthClient`                    | Build a client for a generic `OAuthProvider`.                    |
| `createTikTokClient`                   | Preset for TikTok Login Kit.                                     |
| `client.buildAuthUrl`                  | Build the provider's authorization URL.                          |
| `client.exchangeCode`                  | Exchange an authorization code for tokens.                       |
| `client.refreshAccessToken`            | Refresh an access token from a stored refresh token.             |
| `client.requestClientCredentialsToken` | Request a token for the client itself (`client_credentials`).    |
| `client.revokeToken`                   | Revoke a token at the provider's RFC 7009 endpoint.              |
| `generateState`                        | An unguessable `state` value.                                    |
| `generatePkce`                         | A PKCE S256 verifier and challenge.                              |
| `OAuthTokenError`                      | Thrown on every endpoint failure, with `status` and `error`.     |
| `client.getValidToken`                 | Return a valid token, refreshing lazily within a safety window.  |
| `findExpiringTokens`                   | Filter records expiring within a window (for scheduled refresh). |
