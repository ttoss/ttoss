# @ttoss/http-server-auth

Authentication middleware for `@ttoss/http-server` (Koa). Wraps `@ttoss/auth-core` primitives into a ready-to-use Bearer-token strategy chain.

## Installation

```bash
pnpm add @ttoss/http-server-auth
```

## Usage

### Global middleware

```ts
import { authMiddleware } from '@ttoss/http-server-auth';
import { App } from '@ttoss/http-server';

const app = new App();

app.use(
  authMiddleware({
    strategies: ['jwt', 'apiToken', 'system'],

    jwt: {
      secret: process.env.JWT_SECRET, // or jwks for EdDSA / ES256 tokens
      audience: 'https://api.example.com', // or null to skip the check
      issuer: 'https://auth.example.com', // or null to skip the check
    },

    apiToken: {
      // The second argument is the Koa `ctx`, so the lookup can do
      // request-scoped work (read `ctx.db`, bump `lastUsedAt`, etc.).
      lookup: async (tokenHash, ctx) => {
        const record = await ctx.db.ApiToken.findOne({
          where: { tokenHash, revoked: false },
        });
        if (!record) return null;
        await record.update({ lastUsedAt: new Date() });
        return { id: record.user.publicId, email: record.user.email };
      },
    },

    system: {
      secret: process.env.INTERNAL_API_SECRET,
      user: { id: 'system', email: 'system@internal' },
    },

    allowedOrigins: [
      process.env.APP_URL,
      'http://localhost:3000',
      /\.vercel\.app$/,
    ],

    required: true, // default
  })
);
```

### Per-route middleware

```ts
import { requireAuth } from '@ttoss/http-server-auth';
import { Router } from '@ttoss/http-server';

const router = new Router();

router.get(
  '/internal/revalidate',
  requireAuth({
    strategies: ['system'],
    system: { secret: process.env.INTERNAL_API_SECRET, user: { id: 'system' } },
  }),
  handler
);

router.get(
  '/me',
  requireAuth({
    strategies: ['jwt', 'apiToken'],
    jwt: { secret: process.env.JWT_SECRET, audience, issuer },
    apiToken: { lookup },
  }),
  handler
);
```

### Optional auth

```ts
app.use(
  authMiddleware({
    strategies: ['jwt'],
    jwt: { secret: process.env.JWT_SECRET, audience, issuer },
    required: false, // unauthenticated requests pass through with ctx.state.user === undefined
  })
);
```

## Asymmetric tokens (JWKS)

Give the `jwt` strategy `jwks` instead of `secret` to accept `EdDSA` or `ES256` tokens: the token's header `kid` picks the public key, and the key fixes the algorithm, so an HS256 token is refused. `jwks` is a JWKS document, or a function returning one (sync or async) that is called per request, so a rotated key set stays current.

```ts
import { createSigningKeySet } from '@ttoss/http-server-auth';

const keySet = createSigningKeySet({ keys, retiredKeyTtl: 3600 });

app.use(
  authMiddleware({
    strategies: ['jwt'],
    jwt: { jwks: keySet.jwks, audience, issuer },
  })
);
```

For a third party's keys, return its `jwks_uri` document from the function and cache it; a resolver that throws yields `401`. For an OIDC provider discovered by issuer, use the `oauth` strategy with `createOidcVerifier` from `@ttoss/auth-core/oidc`.

## Context types

On successful authentication the middleware sets:

```ts
ctx.state.user; // AuthenticatedUser
ctx.state.authStrategy; // 'jwt' | 'apiToken' | 'system' | 'oauth'
```

```ts
type AuthenticatedUser = {
  id: string;
  email?: string;
  [key: string]: unknown;
};
```

## Behavior

1. Reads `Authorization: Bearer <token>`; missing header → 401 if `required`.
2. If `allowedOrigins` is configured and the `Origin` header doesn't match → 403. Requests without an Origin header are never rejected.
3. Tries each strategy in `strategies` order; first match wins.
   - `jwt` — verifies a JWT via `@ttoss/auth-core verifyJwt`: HS256 against `jwt.secret`, or `EdDSA` / `ES256` against `jwt.jwks` (see [Asymmetric tokens](#asymmetric-tokens-jwks)). `verifyJwt` refuses a token without `exp`, with a future `nbf`, or whose `aud` / `iss` differ from `jwt.audience` / `jwt.issuer` (both required; `null` skips a check) or whose header `typ` differs from `jwt.typ` when set; `jwt.clockToleranceSeconds` allows clock skew. The user is the token's claims, with `id` set to `sub`.
   - `apiToken` — hashes the token (SHA-256) and calls `apiToken.lookup(hash, ctx)`.
   - `system` — constant-time comparison against `system.secret`.
   - `oauth` — verifies an OAuth provider's Bearer token via `oauth.verify(token, ctx)` (wrap Cognito/Auth0/your own verifier); the user is the verified payload with `id` set to `sub`, so claims like `scope` stay on `ctx.state.user`. A verified token missing an `oauth.requiredScopes` entry yields `403`.
4. All strategies fail and `required` → 401. Failure reason is never leaked. Set `resourceMetadataUrl` to advertise the authorization server on `401` via `WWW-Authenticate` (RFC 9728).

`jwt.mapPayload(payload, ctx)` and `oauth.mapPayload(payload, ctx)` replace the claims with the fields they return (`null` rejects the token), but `id` is always the token's `sub`: neither a claim nor `mapPayload` can authenticate a request as another user. Keep an application id derived from the subject under another field.

`apiToken.lookup` and both `mapPayload` functions receive the Koa `ctx` as a second argument, enabling request-scoped work (e.g. reading a per-request connection off `ctx.db` or updating `lastUsedAt`).

## Email and password flows

`emailAuth()` mounts the credential flows — password sign-up and sign-in, magic
links, mailed numeric codes, address confirmation and password reset — as a Koa
`Router`. It is a thin adapter over `createEmailAuthHandlers` from
[`@ttoss/auth-core`](https://ttoss.dev/docs/modules/packages/auth-core), which
owns the mechanics; this package only maps `ctx` to and from it.

`modes` decides which routes exist, so an app that signs users in with a mailed
code alone never exposes a password endpoint.

```ts
import { App, bodyParser } from '@ttoss/http-server';
import { authMiddleware, emailAuth } from '@ttoss/http-server-auth';

const app = new App();
app.use(bodyParser());

app.use(
  emailAuth({
    modes: ['emailCode'],
    prefix: '/v1',
    userStore,
    oneTimeTokenStore,
    issueSession: (user) => issueSession(user),
    sendEmail: async ({ to, token }) => {
      await ses.send(buildCodeEmail({ to, code: token }));
    },
  }).routes()
);

// Mount after, so the sign-in routes stay reachable without a token.
app.use(
  authMiddleware({ strategies: ['jwt'], jwt: { secret, audience, issuer } })
);
```

Every route is a `POST`, link redemptions included: the token arrives in the body
from the page the user landed on, which keeps it out of server logs and out of
the `Referer` header. The engine also reads a token from the query string, so a
`GET` redemption is available to an app that wants one.

Mount it before `authMiddleware` (or exempt its paths) — a client calls these
routes precisely because it has no token yet. `prefix` applies to every mounted
path when the app versions its API; individual paths are overridable through
`paths`.

## OAuth authorization server

The package also ships `oauthServer()` — a Koa `Router` that issues tokens (`/authorize`, `/token`, `/register`, discovery), a thin adapter over `createOAuthHandlers` from [`@ttoss/auth-core`](https://ttoss.dev/docs/modules/packages/auth-core). Pair it with the `oauth` verification strategy above when one deployment both issues and verifies. The discovery document and `/register` advertise the `refresh_token` grant only when you pass `onRefreshToken`; otherwise they advertise just `authorization_code`, and a registration asking for `refresh_token` has it dropped (or is refused with `invalid_client_metadata` when it asked for nothing else). With `onRevokeToken` it serves `/revoke` (RFC 7009), advertised as `revocation_endpoint`; see [token revocation](https://ttoss.dev/docs/modules/packages/auth-core#token-revocation-rfc-7009). With `signing: { keySet }` it also serves the JWKS at `/.well-known/jwks.json`, advertised as `jwks_uri`, and without `issueTokens` it mints asymmetric access tokens itself. `createSigningKeySet` and `generateSigningKey` are re-exported here; see [signed access tokens](https://ttoss.dev/docs/modules/packages/auth-core#signed-access-tokens-and-jwks). See the [OAuth Authorization Server](https://ttoss.dev/docs/engineering/guidelines/oauth-authorization-server) guideline.

### Protected resource metadata (RFC 9728)

Passing `resource` to `oauthServer()` serves the protected-resource metadata document; `createProtectedResourceMetadataMiddleware` serves the same document when you bring your own auth middleware. Both answer at **every** location RFC 9728 defines for that resource — the root, plus the path-derived `/.well-known/oauth-protected-resource<path>` when the resource identifier carries a path, since §3.1 inserts the well-known segment between host and path. The locations and the document body come from `protectedResourceMetadataPaths` / `protectedResourceMetadataDocument` in `@ttoss/auth-core` (re-exported here), which is also what `getWwwAuthenticateHeader` derives its URL from — so the header and the routes cannot disagree. `oauthServer()` advertises its `scopesSupported` as the document's `scopes_supported`; pass `scopesSupported` to `createProtectedResourceMetadataMiddleware` for the same.

Mount either **before** `authMiddleware`: clients fetch discovery before they have a token.
