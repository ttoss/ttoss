# @ttoss/auth-core

Framework-agnostic authentication primitives for Node.js, with zero
dependencies beyond `node:crypto` (Amazon Cognito verification and generic
OIDC verification excepted).

## Installation

```bash
pnpm add @ttoss/auth-core
```

## Password hashing

PBKDF2-HMAC-SHA256 with 600,000 iterations (OWASP recommendation) and
constant-time comparison. Hashes are self-describing
(`pbkdf2-sha256$<iterations>$<salt>$<hash>`), so iterations can be raised
without invalidating stored hashes. The unversioned `salt:hash` format is
verified, never written.

```ts
import { comparePassword, hashPassword, needsRehash } from '@ttoss/auth-core';

const storedHash = await hashPassword({ password: 'my-password' });
const isMatch = await comparePassword({ password: 'my-password', storedHash });

// On successful login, upgrade weak or unversioned hashes:
if (isMatch && needsRehash(storedHash)) {
  await saveHash(await hashPassword({ password: 'my-password' }));
}
```

## Digests and constant-time comparison

Every SHA-256 digest and constant-time comparison in the package goes through
these helpers, exported for code that hashes or compares a secret the same
way:

```ts
import { safeEqual, sha256Base64Url, sha256Hex } from '@ttoss/auth-core';

sha256Hex('abc'); // 'ba7816bf…', the digest stored for tokens and secrets
sha256Base64Url('abc'); // 'ungWv48B…', PKCE S256 and JWK thumbprints
safeEqual({ expected: storedSecret, presented }); // false when presented is undefined
```

## JWT

Sign and verify JWTs for self-hosted authentication, where the application
owns the signing key. With a `secret`, tokens are HS256:

```ts
import { signJwt, verifyJwt } from '@ttoss/auth-core';

const token = signJwt({
  payload: {
    sub: 'user_123',
    iss: 'https://auth.example.com',
    aud: 'https://api.example.com',
  },
  secret: process.env.JWT_SECRET,
  expiresInSeconds: 60 * 60 * 24 * 7, // 7 days
});

const payload = verifyJwt({
  token,
  secret: process.env.JWT_SECRET,
  audience: 'https://api.example.com',
  issuer: 'https://auth.example.com',
});
```

`signJwt` needs an expiry: `expiresInSeconds`, or a numeric `exp` in the payload. It throws otherwise.

`verifyJwt` returns the payload, or `null` when the token is malformed, badly signed, or fails a claim check:

| Option                  | Required | Check                                                                                                                      |
| ----------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------- |
| —                       | —        | `exp` must be present and numeric, and not past; `nbf`, when present, must not be in the future.                           |
| `audience`              | yes      | `string \| string[] \| null`. The token's `aud` (a string or an array) must name one of them. `null` skips the check.      |
| `issuer`                | yes      | `string \| null`. The token's `iss` must equal it. `null` skips the check.                                                 |
| `typ`                   | no       | The header `typ` must match, case-insensitively and ignoring an `application/` prefix (e.g. `at+jwt` for RFC 9068 tokens). |
| `clockToleranceSeconds` | no       | Seconds of clock skew allowed on `exp` and `nbf`. Defaults to `0`, as in `jose`.                                           |

`audience` and `issuer` are required rather than optional so a verifier cannot forget them: a caller that really accepts any audience or issuer writes `null`, visibly. A JavaScript caller that omits them gets `null` for every token.

### Migrating from unchecked claims

- Every `signJwt` call passes `expiresInSeconds` (or sets `payload.exp`); a token that never expires cannot be minted.
- Every `verifyJwt` call passes `audience` and `issuer` — the values the tokens are minted with, or `null` to skip a check. Tokens already issued without `exp` stop verifying.
- `keySet.verify(token)` is `keySet.verify({ token, audience, issuer })`, with the same options as `verifyJwt`.
- `@ttoss/http-server-auth`'s `jwt` strategy takes the same options next to `secret`.

A shared secret cannot be published, so anyone who verifies HS256 tokens can also mint them. When a third party verifies your tokens, sign with an asymmetric `key` (`EdDSA` / Ed25519 by default, or `ES256`) and hand out its public half as a JWKS. The header carries the key's `kid`, and `verifyJwt({ token, jwks })` picks the key by `kid` and takes the algorithm from the key, never from the token, so a token signed for one mode never passes the other.

```ts
import {
  createSigningKeySet,
  generateSigningKey,
  verifyJwt,
} from '@ttoss/auth-core';

// Once, from a script: store JSON.stringify([key]) as a secret.
const key = generateSigningKey({ alg: 'EdDSA' });

const keySet = createSigningKeySet({
  keys: JSON.parse(process.env.SIGNING_KEYS),
  retiredKeyTtl: 3600, // the longest lifetime of any token a key signs
});

const token = keySet.sign({
  payload: {
    sub: 'user_123',
    iss: 'https://auth.example.com',
    aud: 'https://api.example.com',
  },
  expiresInSeconds: 3600,
});
const payload = verifyJwt({
  token,
  jwks: keySet.jwks(),
  audience: 'https://api.example.com',
  issuer: 'https://auth.example.com',
});
```

`createSigningKeySet` handles rotation. Exactly one key has no `retiredAt`, and that one signs. To rotate, add a new key and set `retiredAt: Date.now()` on the old one. The retired key stays in `jwks()` (and keeps verifying) for `retiredKeyTtl` seconds, so live tokens survive the rotation, and then drops out on its own.

For Amazon Cognito tokens, use `@ttoss/auth-core/amazon-cognito`, which
re-exports [`aws-jwt-verify`](https://github.com/awslabs/aws-jwt-verify).

For any other standards-compliant OIDC provider (Entra ID, Okta, Auth0,
Google, …), use `@ttoss/auth-core/oidc` — see [OIDC](#oidc) below.

## OIDC

`createOidcVerifier` builds a token verifier for any OIDC provider with no
manual JWKS wiring: it fetches the provider's `/.well-known/openid-configuration`
document to discover its signing keys, caches them, handles key rotation
transparently, and verifies the token's signature, issuer, expiry and, when
`audience` is given, audience.

```ts
import { createOidcVerifier } from '@ttoss/auth-core/oidc';

const verifyToken = createOidcVerifier({
  issuer: 'https://login.microsoftonline.com/<tenant>/v2.0',
  audience: 'api://my-api',
});

const payload = await verifyToken(bearerToken);
```

| Option     | Default            | Meaning                                                                |
| ---------- | ------------------ | ---------------------------------------------------------------------- |
| `issuer`   | required           | The token's `iss` must match it exactly; discovery starts from it      |
| `jwksUri`  | discovered         | The provider's JWKS endpoint; when given, no discovery request is made |
| `audience` | none               | The token's `aud` must contain this value (or one of these values)     |
| `fetch`    | the global `fetch` | Makes the discovery and the JWKS requests                              |

When the issuer is configured by a tenant, pass a `fetch` that refuses private
and internal addresses, such as `egressFetch` from `@ttoss/egress`. A refused
request fails verification, and the next call retries discovery:

```ts
import { createOidcVerifier } from '@ttoss/auth-core/oidc';
import { egressFetch } from '@ttoss/egress';

const verifyToken = createOidcVerifier({
  issuer: tenant.oidcIssuer,
  audience: 'https://api.example.com',
  fetch: egressFetch({ noun: 'OIDC issuer' }),
});
```

`discoverOidcConfiguration({ issuer, fetch })` returns the discovery document
alone (`issuer`, `jwksUri`, `authorizationEndpoint`, `tokenEndpoint`).

When wiring this into `@ttoss/http-server-mcp`, pass `resourceIndicator`
alongside `verifyToken`:

```ts
import { createOidcVerifier } from '@ttoss/auth-core/oidc';
import { createMcpRouter } from '@ttoss/http-server-mcp';

const mcpRouter = createMcpRouter(mcpServer, {
  auth: {
    verifyToken: createOidcVerifier({
      issuer: 'https://login.microsoftonline.com/<tenant>/v2.0',
    }),
    resourceIndicator: 'https://mcp.example.com',
  },
});
```

Create one verifier at startup and reuse it across requests — discovery and
the JWKS cache are scoped to the verifier instance, not the process.

## One-time tokens

Building block for magic links, email verification, and password reset.
Store only `tokenHash` and `expires`; send `token` to the user and destroy
the record after a successful verification.

```ts
import { generateOneTimeToken, verifyOneTimeToken } from '@ttoss/auth-core';

const { token, tokenHash, expires } = generateOneTimeToken({
  expiresInSeconds: 60 * 60, // 1 hour, e.g. for password reset
});

// later, when the user clicks the link:
const isValid = verifyOneTimeToken({ token: received, tokenHash, expires });
```

Pass `format: 'numeric'` for a short code the user retypes from their email
instead of a link they click. Digits are drawn by rejection sampling so the
keyspace stays uniform, and the lifetime defaults to 10 minutes rather than 24
hours because ~20 bits of entropy makes a long window a guessing window.

```ts
const { token, tokenHash, expires } = generateOneTimeToken({
  format: 'numeric',
  digits: 6, // default; 4 to 12 supported
});
```

A short code is only safe with a bounded attempt count, which
`createEmailAuthHandlers` below enforces. Rolling your own means bounding the
guesses yourself.

## Email and password flows

`createEmailAuthHandlers` composes the primitives above into the credential
flows an application actually mounts — password sign-up and sign-in, magic
links, mailed numeric codes, address confirmation, and password reset. It stays
true to the package's contract: no database and no mail transport. Persistence
arrives as stores, session minting as `issueSession`, and delivery as
`sendEmail`, which receives the plaintext token exactly once and sends it with
whichever provider the application already uses.

`modes` decides which flows exist, so an application that only signs users in
with a mailed code never exposes a password endpoint.

```ts
import { createEmailAuthHandlers } from '@ttoss/auth-core';

const handlers = createEmailAuthHandlers({
  modes: ['emailCode'],

  userStore: {
    findByEmail: (email) => db.User.findOne({ where: { email } }),
    create: ({ email, passwordHash, emailVerified }) =>
      db.User.create({ email, passwordHash, emailVerified }),
    update: ({ id, ...changes }) => db.User.update(changes, { where: { id } }),
  },

  oneTimeTokenStore: {
    /* save, find, findByEmail, delete (returns whether it removed the row),
       deleteFor, incrementAttempts */
  },

  issueSession: (user) => issueSession(user),

  sendEmail: async ({ to, purpose, token, url, expires }) => {
    await ses.send(buildAuthEmail({ to, purpose, token, url, expires }));
  },

  baseUrl: process.env.APP_URL,
  ttl: { emailCode: 60 * 10 },
  emailCode: { digits: 6, maxAttempts: 5 },

  hooks: {
    onUserCreated: (user) => createDefaultWorkspace(user),
    enrichSession: ({ session, user }) => ({
      ...session,
      plan: planFor(user),
    }),
  },
});
```

Each handler takes a normalized request and resolves to a status and a body, so
it is mountable on any runner. For Koa, `emailAuth()` from
[`@ttoss/http-server-auth`](https://ttoss.dev/docs/modules/packages/http-server-auth)
does it for you.

Every handler returns expected outcomes as responses — `invalid_credentials`,
`invalid_token`, `expired_token`, `too_many_attempts` and friends, under a
stable `error.code`. Only genuinely unexpected failures throw, `sendEmail`
included, so a delivery outage reaches the application's error reporting rather
than being folded into a 200.

Two behaviours are deliberate and worth knowing before you diff them against
your own implementation. The endpoints that mail something always return the
same acknowledgement whether or not the address is on file, so the response
cannot be used to enumerate accounts; and sign-in runs a decoy PBKDF2 compare
for an unknown address, so response time cannot either.

### Capping how often an address is mailed

Pass `requestRateLimit` and the send endpoints stop being a way to mail a
stranger repeatedly. Without it they will send as fast as they are called —
issuing a new token invalidates the previous one, which limits how many tokens
are _redeemable_ rather than how many messages go out.

```ts
requestRateLimit: {
  store: myRateLimitStore, // { recent, record }
  cooldownSeconds: 60,     // default
  maxPerWindow: 10,        // default
  windowSeconds: 60 * 60 * 24, // default
}
```

The cap is applied to the request, before the engine looks the address up, and
**every** request is recorded whether or not mail followed. Counting only the
requests that produced mail would make a `429` mean "this address has an
account" — reintroducing the enumeration oracle the rest of the flow avoids.

`createMemoryRequestRateLimitStore` is a reference implementation. Back it with
something shared in production: a per-process limiter caps each replica
separately, so a fleet of N sends N times the intended rate.

## API tokens

Personal access tokens in the form `<prefix>_<body>`, where the body is hex or
base62 (`[0-9A-Za-z]`), recognizable in logs and secret scanners. Show the
plain token once; persist only the SHA-256 hash and a short display prefix.

```ts
import { generateApiToken, verifyApiToken } from '@ttoss/auth-core';

const { token, tokenHash, displayPrefix } = generateApiToken({
  prefix: 'myapp',
  encoding: 'base62', // optional; `hex` by default, same length either way
});

const isValid = verifyApiToken({
  token: received,
  tokenHash,
  expiresAt: storedExpiresAt, // optional
});
```

## Encryption at rest

AES-256-GCM helpers for storing sensitive values (e.g., third-party API
keys) in a database. The ciphertext is a single base64 string containing
the IV, auth tag, and payload. Decryption throws on a wrong key or
tampered ciphertext.

```ts
import {
  decryptValue,
  encryptValue,
  generateEncryptionKey,
} from '@ttoss/auth-core';

// Generate once and store in a secret manager:
const key = generateEncryptionKey(); // 64-char hex (32 bytes)

const ciphertext = encryptValue({ plaintext: 'third-party-api-key', key });
const plaintext = decryptValue({ ciphertext, key });
```

## Webhook signatures

HMAC-SHA256 payload signing using the common `sha256=<hex>` header
convention (e.g., GitHub's `X-Hub-Signature-256`), with constant-time
verification on the receiving side.

```ts
import {
  generateWebhookSecret,
  signWebhookPayload,
  verifyWebhookSignature,
} from '@ttoss/auth-core';

// Sender:
const secret = generateWebhookSecret();
const signature = signWebhookPayload({ payload: body, secret });
// send as a header, e.g. `X-Myapp-Signature: ${signature}`

// Receiver:
const isValid = verifyWebhookSignature({ payload: body, secret, signature });
```

An empty secret is refused: signing throws a `TypeError` and verifying answers
`false`.

### Timestamped signatures

`t=<unix seconds>,v1=<hex>`, an HMAC-SHA256 of `<t>.<payload>`. The timestamp
is signed with the body, so the receiver refuses a replay by its age. Sign each
delivery attempt afresh, and verify over the raw body as received.

```ts
import {
  signTimestampedWebhookPayload,
  verifyTimestampedWebhookSignature,
} from '@ttoss/auth-core';

// Sender:
const signature = signTimestampedWebhookPayload({ payload: body, secret });

// Receiver: `null` unless the digest matches and `t` is within 300 seconds.
const verified = verifyTimestampedWebhookSignature({
  payload: rawBody,
  secret,
  signature,
  toleranceSeconds: 300, // default; `Infinity` skips the age check
});
// verified?.digest names the delivery, e.g. as an idempotency key
```

## Encoding helpers

```ts
import { decode, encode } from '@ttoss/auth-core';

const encoded = encode({ id: 1 }); // base64 JSON
const obj = decode(encoded);
```

## OAuth 2.1 authorization server

`createOAuthHandlers` is a **runner-agnostic** OAuth 2.1 authorization-server engine: it implements the authorize/token/register flow and discovery metadata (RFC 8414, 7591, 7636, 6749, 9728) on top of the PKCE/code/JWT primitives above. It operates on plain `{ query, body, headers }` → `{ status, body, headers, redirect }` objects, with no HTTP framework coupling, so any runtime (Koa, AWS Lambda, GraphQL) can host it through a thin adapter — [`@ttoss/http-server-auth`](https://ttoss.dev/docs/modules/packages/http-server-auth) ships the Koa one as `oauthServer()`.

```ts
import { createOAuthHandlers } from '@ttoss/auth-core';

const oauth = createOAuthHandlers({
  issuer,
  clientStore,
  authCodeStore,
  issueTokens,
  onAuthorize,
});
const res = await oauth.token({ query: {}, body, headers }); // { status, body }
```

The token endpoint authenticates the client with an `Authorization: Basic` header (`client_secret_basic`), body credentials (`client_secret_post`), or `client_id` alone for a public client. A failed authentication answers `401 invalid_client` with `WWW-Authenticate: Basic` (RFC 6749 §5.2), including a malformed Basic header — bad base64, no colon, or bad percent-encoding — which never falls back to body credentials. An adapter applies the response's `headers`.

An authorization code is redeemed once (RFC 6749 §4.1.2), even under concurrent token requests, because the token endpoint reads it through `AuthCodeStore.consume(code)`: it must atomically remove the code and return it, or `undefined` once it is gone, so only one of any concurrent calls gets it — in SQL, one `DELETE … WHERE code_hash = $1 RETURNING *`. The code is consumed before any check, so a failed exchange burns it too. `AuthCodeStore` is `{ save, consume }`.

Setting `resource` also enables resource indicators ([RFC 8707](https://www.rfc-editor.org/rfc/rfc8707)): a `resource` parameter on `/authorize` or `/token` that names anything else fails with `invalid_target`, and `issueTokens` receives `resource` so the app can put it in the token's `aud` — the claim `@ttoss/http-server-mcp`'s `resourceIndicator` checks. Without `resource`, the parameter is ignored.

The `refresh_token` grant exists only when you pass `onRefreshToken`. The discovery metadata (`grant_types_supported`) and Dynamic Client Registration follow suit: without it they advertise only `authorization_code`, so a client never expects a refresh token it cannot use. A registration that asks for `refresh_token` on such a server has that grant dropped (RFC 7591 lets the server replace requested metadata) and gets back the grants it can use; one that asks for nothing but `refresh_token` is refused with `invalid_client_metadata`. With `onRefreshToken`, both advertise `['authorization_code', 'refresh_token']`, and a client registered without `grant_types` gets both.

### Signed access tokens and JWKS

Pass `signing: { keySet }` and the server mints access tokens itself, so `issueTokens` becomes optional. Each token is an RFC 9068 JWT (`typ: at+jwt`) signed by the key set's current key, carrying `iss`, `sub`, `aud` (the `resource`, or the issuer when unset), `exp`, `iat`, `jti`, `scope`, `client_id`, and whatever `claims` returns. App claims cannot override those registered names. The server also serves the key set at `/.well-known/jwks.json` (`endpoints.jwks`) and advertises it as `jwks_uri` in its metadata, so a resource server run by someone else verifies tokens through discovery alone, for example with `createOidcVerifier` or `jose`.

```ts
const oauth = createOAuthHandlers({
  issuer,
  resource: 'https://mcp.example.com/mcp',
  clientStore,
  authCodeStore,
  onAuthorize,
  onRefreshToken: refresh.onRefreshToken,
  signing: {
    keySet,
    accessTokenTtl: 3600, // keep keySet's retiredKeyTtl at least this long
    claims: ({ subject }) => ({ tenant: tenantOf(subject) }),
    issueRefreshToken: refresh.issue,
  },
});
```

When you pass both `issueTokens` and `signing`, your `issueTokens` mints the tokens and `signing` only publishes the JWKS.

Your app keeps its user model, signing keys, and login/consent UI behind the hooks. See the [OAuth Authorization Server](https://ttoss.dev/docs/engineering/guidelines/oauth-authorization-server) guideline for the full flow.

### Protected resource metadata (RFC 9728)

Three helpers own the RFC 9728 document — its shape, where it is served, and the `WWW-Authenticate` value that points clients at it. They live here so every consumer derives the same answers; `oauthServer`, `createProtectedResourceMetadataMiddleware` and `@ttoss/http-server-mcp`'s router all build on them.

```ts
import {
  protectedResourceMetadataDocument,
  protectedResourceMetadataPaths,
  protectedResourceMetadataUrl,
} from '@ttoss/auth-core';

protectedResourceMetadataPaths({ resource: 'https://host/mcp' });
// => ['/.well-known/oauth-protected-resource/mcp',
//     '/.well-known/oauth-protected-resource']

protectedResourceMetadataUrl({ resource: 'https://host/mcp' });
// => 'https://host/.well-known/oauth-protected-resource/mcp'
```

The subtlety worth centralising: RFC 9728 §3.1 derives the metadata URL by inserting the well-known segment **between the host and the resource's path** — `https://host/mcp` is discovered at `https://host/.well-known/oauth-protected-resource/mcp`, not at `https://host/mcp/.well-known/…` and not only at the root. A server that answers only at the root fails a client that applies the rule, so `protectedResourceMetadataPaths` returns every location the document must be served at (de-duplicated to just the root for an origin-only resource). `getWwwAuthenticateHeader` advertises the derived URL.

The two differ on a malformed `resource` on purpose: `protectedResourceMetadataPaths` falls back to the root, because a path is matched against incoming requests and a bad value must not crash route registration, while `protectedResourceMetadataUrl` **throws**, because its result is handed to clients in a response header where an unparseable URL is a dead end they cannot work around and nobody operating the server would see.

### Client secrets

`hashClientSecret` and `verifyClientSecret` hash a `client_secret` with SHA-256 and compare a presented value against a stored hash in constant time. Plain SHA-256 is deliberate: a registered secret is 32 random bytes, so there is no low-entropy guess space for `hashPassword`'s PBKDF2 to slow down.

Implement the optional `ClientStore.verifyClientSecret` to use them, and the raw secret never has to be recoverable — the engine hands your store the presented value instead of comparing the one `get` returned. A store that omits the method makes the engine fall back to comparing `get`'s `client_secret`, which requires keeping that value recoverable.

### Refresh token rotation

`createRefreshRotation` implements opaque, server-stored refresh tokens with OAuth 2.1 rotation against any `RefreshTokenStore`: single use, expiry, scope narrowing, and reuse detection (replaying a rotated token revokes the owner's whole token set). Only token hashes are persisted. Wire `issue` into `issueTokens` and pass the ready `onRefreshToken` straight through.

Single use holds under concurrency because it rests on `RefreshTokenStore.consume({ tokenHash, at })`, which must atomically mark a live token consumed and return `true` only to the call that did it — in SQL, `UPDATE … SET consumed_at = $at WHERE token_hash = $1 AND consumed_at IS NULL` and report whether a row changed. Of two concurrent refreshes with one token, exactly one succeeds; the other is treated as reuse and revokes the owner's chain (or, with the options below, the token's family, unless inside the reuse grace window). The one-time token flows (magic links, password reset, email verification, codes) follow the same rule: `OneTimeTokenStore.delete` returns `true` only to the call that removed the row, and only that call signs in.

```ts
import { createRefreshRotation } from '@ttoss/auth-core';

const refresh = createRefreshRotation({ store: refreshTokenStore });

createOAuthHandlers({
  // …,
  issueTokens: async ({ subject, scopes, client, familyId }) => ({
    accessToken: signJwt({
      payload: { sub: subject },
      secret,
      expiresInSeconds: 3600,
    }),
    refreshToken: await refresh.issue({ client, subject, scopes, familyId }),
    expiresIn: 3600,
  }),
  onRefreshToken: refresh.onRefreshToken,
});
```

Every token belongs to a **family**, one login session: `issue` without a `familyId` starts one, and `onRefreshToken` returns the presented token's `familyId` (handed to `issueTokens` on a refresh grant) so the successor stays in it.

| Option              | Default   | Effect                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `revokeOnReuse`     | `'owner'` | What a reuse revokes: every token of the `(clientId, subject)` owner, or `'family'`, only the presented token's session, leaving the owner's other sessions signed in. `'family'` needs `RefreshTokenStore.deleteByFamily` and is refused at construction without it; a stored token without a `familyId` falls back to the owner.                                                                |
| `reuseGraceSeconds` | `0` (off) | A token presented again within this many seconds of its first exchange is approved, not treated as reuse, and so is a lost `consume` race inside the window. Two browser tabs restoring one session from a shared cookie present the same token at once; without a window the second tab revokes the session. A token stolen and replayed inside the window is not caught, so keep it to seconds. |

```ts
const sessions = createRefreshRotation({
  store: refreshTokenStore, // implements deleteByFamily
  revokeOnReuse: 'family',
  reuseGraceSeconds: 10,
});
```

### Token revocation (RFC 7009)

Pass `onRevokeToken` to serve `POST /revoke` and advertise it as `revocation_endpoint` (with `revocation_endpoint_auth_methods_supported`). The client authenticates as at the token endpoint, a public client by its `client_id`; the hook receives `{ token, tokenTypeHint, client }`, and the endpoint answers `200 {}` whether or not the token was known, so a caller learns nothing about it.

`RefreshRotation.revoke({ token, client })` revokes a refresh token issued to that client, removing what a reuse would (`revokeOnReuse`), and returns its `{ clientId, subject }` so the app can end that grant's access tokens too; a token it does not know, or issued to another client, is left alone and returns `undefined`.

```typescript
const refresh = createRefreshRotation({ store });

createOAuthHandlers({
  // …
  onRefreshToken: refresh.onRefreshToken,
  onRevokeToken: async (args) => {
    const owner = await refresh.revoke(args);
    if (owner) await endGrant(owner);
  },
});
```

### Opaque access tokens

`createAccessTokenVerifier` verifies opaque, server-stored access tokens (and long-lived personal API keys) against any `AccessTokenStore`. Tokens are stored **hash-at-rest** — only the SHA-256 hash crosses the store boundary, so a store compromise leaks nothing usable. Verification is **default-deny** (an unknown or expired token returns `null` without revealing whether it ever existed) and **revocation is immediate** (a token removed via `delete`/`deleteBySubject` fails the next call). Mint the opaque value with `generateApiToken`; its default hashing matches the verifier, so no extra wiring is needed.

```ts
import { createAccessTokenVerifier, generateApiToken } from '@ttoss/auth-core';

// Issue: persist only the hash; show the plain token to the user once.
const { token, tokenHash } = generateApiToken({ prefix: 'myapp' });
await store.save({
  tokenHash,
  subject: 'user_123',
  scopes: ['read'],
  clientId,
  expiresAt: Date.now() + 3600_000, // null = never expires (personal API keys)
});

// Verify (e.g. inside an MCP/HTTP auth layer).
const verify = createAccessTokenVerifier({ store, touchLastUsed: true });
const identity = await verify(bearerToken); // VerifiedAccessToken | null
```

Prefer short-lived signed JWT access tokens (`signJwt`/`verifyJwt`) with refresh rotation when statelessness matters; reach for the opaque store when you need revocable access tokens or API keys.

`StoredAccessToken` carries two optional display fields useful for token-management UIs:

- `displayPrefix` — a masked safe-to-show value (e.g. `"oca_3f2a…"`) generated by `generateApiToken`, so users can identify a token without exposing the full secret.
- `createdAt` — Unix timestamp (ms) when the token was issued, for sorted listing.

`AccessTokenStore` also accepts an optional `listBySubject(subject)` method. When implemented, it enables listing all active tokens for a user — useful for "Your active sessions" or "Personal access tokens" management pages.

```ts
const tokens = await store.listBySubject!('user_123');
// [{ tokenHash, displayPrefix, createdAt, expiresAt, scopes, … }, …]
```

### Server-held consent

`createPendingConsentOnAuthorize` is the `onAuthorize` hook for a consent screen that lives outside the authorization server. `/authorize` validates the client and `redirect_uri`, stores the request as a `PendingAuthorization` in your `PendingAuthorizationStore`, and redirects to the consent screen with only an opaque `consent_request` id. The screen never reads OAuth parameters from its own URL:

- `getConsentRequest({ store, id, clientStore })` returns what to show: the registered client's name and logo, the `redirectUri` the code will be sent to, and the scopes. It returns `undefined` for an unknown, expired or already-approved id.
- `approveConsentRequest({ store, id, subject, authorizeUrl })` records the signed-in user's approval and returns the resumed `/authorize` request as `resumeParams`, rebuilt from the stored request and carrying a one-time `consent_resume` secret, plus the full `redirect` URL when you pass `authorizeUrl` (omit it when the caller builds the URL itself). Hand either only to the approver.
- `denyConsentRequest({ store, id })` discards a request that is not yet approved.

The resumed `/authorize` is approved only when it presents the resume secret and the stored request is approved, unexpired and identical to the incoming one (client, `redirect_uri`, scopes, PKCE challenge, `state`, `resource`). The approval is then consumed. So an approval can be redeemed neither by a different client or redirect nor by whoever else holds the request id, such as the client that started the request.

`PendingAuthorizationStore.approve` and `consume` must be atomic (a conditional `UPDATE … RETURNING`, a `DELETE … RETURNING`), so two concurrent calls never both succeed. Name and logo are self-reported at dynamic client registration; show `redirectUri` as the fact.

```ts
import {
  approveConsentRequest,
  createPendingConsentOnAuthorize,
  getConsentRequest,
} from '@ttoss/auth-core';

const onAuthorize = createPendingConsentOnAuthorize({
  consentUrl: 'https://app.example.com/consent',
  store: pendingAuthorizationStore,
});

// Consent page backend
const view = await getConsentRequest({ store, id, clientStore });
const { redirect } = await approveConsentRequest({
  store,
  id,
  subject: session.userId,
  authorizeUrl: 'https://auth.example.com/authorize',
});
```

`createMemoryPendingAuthorizationStore` is the in-memory reference store.

### Consent-redirect enrichment

`createRedirectConsentOnAuthorize` is deprecated: its consent screen renders from URL parameters and its grant is keyed by `codeChallenge` alone, so a link built by an attacker can show a trusted client while the attacker's own client redeems the grant. Use `createPendingConsentOnAuthorize`.

`createRedirectConsentOnAuthorize` accepts two optional parameters for enriching the consent-screen redirect URL with client display data:

- `clientStore` — fetches the registered `OAuthClient` record by `client_id`. When found, `client_name` and `logo_uri` fields are appended as query parameters so the consent screen can display them without a separate API call.
- `getClientDisplayFallback` — called with `{ clientId, client? }` when the registered record is absent or missing display fields. Return a partial `ClientDisplay` (`{ clientName?, logoUri? }`) to fill the gaps. Consumer-owned — ttoss never hard-codes client display data.

`@ttoss/auth-postgresdb`'s `createConsentStore` is the Postgres `ConsentGrantStore`; it also writes the grant the consent page records.

```ts
import {
  createRedirectConsentOnAuthorize,
  type ClientDisplay,
} from '@ttoss/auth-core';

const onAuthorize = createRedirectConsentOnAuthorize({
  consentUrl: 'https://app.example.com/consent',
  getConsentGrant,
  deleteConsentGrant,
  clientStore,
  getClientDisplayFallback: ({ clientId }): ClientDisplay => ({
    clientName: clientNames[clientId],
    logoUri: clientLogos[clientId],
  }),
});
```

### In-memory reference stores

`createMemoryClientStore`, `createMemoryAuthCodeStore`, `createMemoryRefreshTokenStore`, and `createMemoryAccessTokenStore` are `Map`-backed implementations of the store contracts — for tests, local development, and examples. Production swaps in a durable backend behind the same interfaces.

`createMemoryAccessTokenStore` implements `listBySubject` and round-trips `displayPrefix`/`createdAt` for tests and local development.

`createMemoryUserStore` and `createMemoryOneTimeTokenStore` do the same for the email and password flows, including the attempt counting the `emailCode` mode requires — useful as a reference when implementing the contracts against a real database.
