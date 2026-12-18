---
title: OAuth Authorization Server — Issuing Tokens for Your Own App
---

This guideline covers an app acting as an **OAuth 2.1 authorization server**: it lets clients register, runs the login/consent flow against your existing user model, and issues access and refresh tokens. The spec mechanics (RFC 8414, 7591, 7636, 6749, 9728) live in a **runner-agnostic engine** — `createOAuthHandlers` in [`@ttoss/auth-core`](/docs/modules/packages/auth-core) — that operates on plain request/response objects, so any runtime can host it. [`@ttoss/http-server-auth`](/docs/modules/packages/http-server-auth) ships the Koa adapter, `oauthServer()`; an AWS Lambda or GraphQL runner would adapt the same engine. Your app keeps its user model, signing keys, and login UI behind hooks.

| Role             | You are…                                 | Covered by                                                             |
| ---------------- | ---------------------------------------- | ---------------------------------------------------------------------- |
| OAuth **server** | issuing tokens for your own app          | this guideline                                                         |
| OAuth **client** | obtaining tokens from a third party      | [OAuth Client](/docs/engineering/guidelines/oauth-third-party-client)  |
| MCP application  | the MCP-specific use of these primitives | [MCP Server with OAuth](/docs/engineering/guidelines/mcp-server-oauth) |

## What ttoss owns vs. what your app owns

ttoss owns only the protocol: discovery metadata, PKCE verification, code exchange, and dynamic client registration. Everything app-specific stays behind pluggable hooks, so your user model, signing keys, and authentication never leave your app.

| ttoss (`createOAuthHandlers` + `oauthServer`) | Your app (hooks & stores)                                    |
| --------------------------------------------- | ------------------------------------------------------------ |
| `/authorize`, `/token`, `/register` wiring    | `clientStore`, `authCodeStore` — persistence                 |
| PKCE S256 verification, single-use codes      | `onAuthorize` — login + consent UI, bound to your user model |
| Discovery metadata (RFC 8414 / 9728), JWKS    | `issueTokens` or `signing` — mint tokens with your keys      |
| `authorization_code` + `refresh_token` flow   | `onRefreshToken` — validate refresh tokens                   |
| `/revoke` (RFC 7009), client authentication   | `onRevokeToken` — revoke what the client hands back          |

```mermaid
sequenceDiagram
    participant Client
    participant AS as Your auth server
    participant App as Your hooks
    Client->>AS: GET /.well-known/oauth-authorization-server
    Client->>AS: POST /register (RFC 7591)
    Client->>AS: GET /authorize + PKCE challenge
    AS->>App: onAuthorize (login & consent)
    App->>Client: redirect with ?code=
    Client->>AS: POST /token (code + verifier)
    AS->>App: issueTokens
    App->>Client: access + refresh tokens
```

## Setup

`oauthServer()` returns a Koa router you mount on your `@ttoss/http-server` app (it wraps the `createOAuthHandlers` engine). The four hooks below are the entire app-specific surface.

```typescript
import { signJwt, verifyJwt } from '@ttoss/auth-core';
import { App, bodyParser } from '@ttoss/http-server';
import { oauthServer } from '@ttoss/http-server-auth';

const authServer = oauthServer({
  issuer: 'https://api.example.com',
  clientStore, // register/lookup clients in your datastore
  authCodeStore, // short-lived codes + PKCE challenge in your datastore
  scopesSupported: ['profile', 'write:posts'],

  // App-owned token minting — ttoss never sees your signing keys.
  issueTokens: async ({ subject, scopes }) => ({
    accessToken: signJwt({
      payload: { sub: subject, scope: scopes.join(' ') },
      secret: process.env.JWT_SECRET!,
      expiresInSeconds: 3600,
    }),
    refreshToken: signJwt({
      payload: { sub: subject, scope: scopes.join(' ') },
      secret: process.env.JWT_REFRESH_SECRET!,
      expiresInSeconds: 60 * 60 * 24 * 30,
    }),
    expiresIn: 3600,
  }),

  // App-owned login/consent — read your own session, then approve or redirect.
  // Runner-agnostic: you get the request headers, not a framework context.
  onAuthorize: async ({ headers, request }) => {
    const session = await getSession(headers.cookie);
    if (!session) {
      return { approved: false, redirect: '/login' };
    }
    return { approved: true, subject: session.userId, scopes: request.scopes };
  },

  // App-owned refresh validation — enables the refresh_token grant.
  onRefreshToken: async ({ refreshToken }) => {
    const payload = verifyJwt({
      token: refreshToken,
      secret: process.env.JWT_REFRESH_SECRET!,
      audience: null,
      issuer: null,
    });
    if (!payload) return undefined; // reject — client must re-authorize
    return {
      subject: payload.sub as string,
      scopes: (payload.scope as string).split(' '),
    };
  },
});

const app = new App();
app.use(bodyParser());
app.use(authServer.routes());
```

## Discovery

Clients bootstrap by fetching metadata, so they need no manual configuration. The router serves `/.well-known/oauth-authorization-server` ([RFC 8414](https://www.rfc-editor.org/rfc/rfc8414)) advertising the `authorization_endpoint`, `token_endpoint`, `registration_endpoint`, supported grants (`authorization_code`, plus `refresh_token` only when `onRefreshToken` is set), and `code_challenge_methods_supported: ['S256']`. Set `resource` to also serve `/.well-known/oauth-protected-resource` ([RFC 9728](https://www.rfc-editor.org/rfc/rfc9728)), which pairs a resource URL with this issuer as its authorization server and advertises `scopesSupported` as its `scopes_supported`.

## Signed access tokens

The setup above signs with an HS256 secret, so only a party holding that secret can verify, and every holder can mint. When a resource server you do not run must accept your tokens (a remote MCP host verifying tenant tokens by `jwks_uri`, for example), drop `issueTokens` and pass `signing: { keySet }` with a key set from `createSigningKeySet`. The server then mints RFC 9068 JWTs with an Ed25519 or P-256 key, serves the public keys at `/.well-known/jwks.json`, and advertises them as `jwks_uri`. The verifier needs nothing but discovery. Rotating a key keeps the retired one published until the tokens it signed have expired. See [signed access tokens](/docs/modules/packages/auth-core#signed-access-tokens-and-jwks) for the claims and the rotation steps.

## Resource indicators

MCP clients send a `resource` parameter ([RFC 8707](https://www.rfc-editor.org/rfc/rfc8707)) naming the server they want a token for. With `resource` set, the server rejects any other value with `invalid_target` and passes `resource` to `issueTokens`; put it in the token's `aud` so the resource server's audience check (`resourceIndicator` on `createMcpRouter`) accepts it and rejects tokens minted for anything else. Without `resource`, the parameter is ignored.

## Dynamic client registration

`POST /register` ([RFC 7591](https://www.rfc-editor.org/rfc/rfc7591)) lets clients self-register: they post their `redirect_uris` and metadata, and the server issues a `client_id` (plus a `client_secret` for confidential clients) and persists it via `clientStore.register`. Your `ClientStore` only needs `get(clientId)` and `register(client)` — back it with DynamoDB, Postgres, or anything else. A client that omits `grant_types` gets the grants the server supports. Without `onRefreshToken` a requested `refresh_token` grant is dropped from the registration, and a request for `refresh_token` alone is refused with `invalid_client_metadata`.

Implement the optional `verifyClientSecret({ clientId, clientSecret })` to keep secrets hashed at rest: the server hands over the value the client presented and your store compares it against its own stored form with `verifyClientSecret` from `@ttoss/auth-core`, so the raw secret never has to be recoverable. Without it the server compares the `client_secret` your `get` returns, which means the store must keep that value recoverable. `@ttoss/auth-postgresdb` implements it, so `client_secret_hash` is all its `oauth_clients` table holds.

## Authorization endpoint and PKCE

`GET /authorize` validates the `client_id` and `redirect_uri` against the store, then calls your `onAuthorize` hook with the request and its headers. Return `{ approved: true, subject }` once the user is authenticated and has consented — the server issues a single-use code bound to the user, the requested scopes, and the PKCE challenge. Return `{ approved: false, redirect }` to send the user to your own login page (or `{ approved: false, status, body }` for an inline response); the adapter performs it. **PKCE S256 is mandatory** ([RFC 7636](https://www.rfc-editor.org/rfc/rfc7636)): the `code_challenge` is bound to the code and verified at the token endpoint, so codes are useless if intercepted.

The `subject` you return is the only link between OAuth and your user model — it is whatever stable user identifier you put in the issued token.

## Token endpoint

`POST /token` handles two grants ([RFC 6749](https://www.rfc-editor.org/rfc/rfc6749)). The `authorization_code` grant runs once at the end of login, verifying the PKCE `code_verifier` against the stored challenge before calling `issueTokens` and deleting the single-use code. The `refresh_token` grant lets a client renew an expired access token without sending the user back through login; it is enabled only when you supply `onRefreshToken`, which validates the presented token and returns the `subject` and `scopes` to re-issue (return `undefined` to reject). Omit `onRefreshToken` and refresh requests get `unsupported_grant_type`, and discovery and registration stop advertising the grant, so clients do not wait on a refresh token they can never use.

## Refresh token rotation

A self-validating JWT refresh token (as in the setup example) is simple but cannot be revoked before it expires and offers no protection if it leaks. When that matters, use **opaque, server-stored refresh tokens with rotation** — the OAuth 2.1 recommendation. `createRefreshRotation` from `@ttoss/auth-core` implements the mechanics that are a common source of security bugs when hand-rolled, against any [`RefreshTokenStore`](/docs/modules/packages/auth-core) backend (DynamoDB, Postgres, …): single use, expiry with sweep-on-access, scope narrowing, and **reuse detection** — replaying an already-rotated token revokes the owner's entire token set, forcing re-authentication.

Wire it through the two existing hooks: `issue` mints a tracked token inside `issueTokens`, and the ready `onRefreshToken` validates and rotates.

```typescript
import { createRefreshRotation } from '@ttoss/auth-core';

const refresh = createRefreshRotation({ store: refreshTokenStore });

const authServer = oauthServer({
  // …issuer, clientStore, authCodeStore, onAuthorize…
  issueTokens: async ({ subject, scopes, client }) => ({
    accessToken: signJwt({
      payload: { sub: subject, scope: scopes.join(' ') },
      secret: process.env.JWT_SECRET!,
      expiresInSeconds: 3600,
    }),
    refreshToken: await refresh.issue({ client, subject, scopes }),
    expiresIn: 3600,
  }),
  onRefreshToken: refresh.onRefreshToken,
});
```

The store persists only token hashes — plaintext tokens never touch your database — keyed so the `(clientId, subject)` owner is the unit revoked on reuse.

## Token revocation

A client that signs out, such as a CLI on `logout`, tells the server to drop its refresh token through `POST /revoke` ([RFC 7009](https://www.rfc-editor.org/rfc/rfc7009)), served and advertised as `revocation_endpoint` only when you pass `onRevokeToken`. The engine authenticates the client and answers `200` whatever the token was; your hook revokes it, and `refresh.revoke(args)` does that for rotated refresh tokens, returning the owner whose access tokens you then end. See [token revocation](/docs/modules/packages/auth-core#token-revocation-rfc-7009).

## Stores

`@ttoss/auth-core` ships `createMemoryClientStore`, `createMemoryAuthCodeStore`, and `createMemoryRefreshTokenStore` — `Map`-backed implementations of the three store contracts. They are for tests, local development, and examples (state is lost on restart); production swaps in a durable backend behind the same interfaces.

For Postgres that backend is [`@ttoss/auth-postgresdb`](/docs/modules/packages/auth-postgresdb): register its `oauthModels` alongside your own so `ttoss-postgresdb sync` manages the tables, then build every store from the `db` handle.

```typescript
import {
  createPostgresdbOAuthStores,
  oauthModels,
} from '@ttoss/auth-postgresdb';
import { initialize } from '@ttoss/postgresdb';

const db = await initialize({ models: { ...oauthModels, User } });

const { clientStore, authCodeStore, consentStore, refreshTokenStore } =
  createPostgresdbOAuthStores({ db });
```

Writing a store by hand? Some details are not obvious from the interfaces. `AuthCodeStore.consume` is handed the plaintext code, but the engine reads only the bound metadata off the result — so hash the code to look the row up and echo the presented value back, because a code that travels through a browser redirect must not sit in the database in plaintext. And a live refresh token's `consumedAt` must be **absent**, never `null`: rotation treats `consumedAt !== undefined` as reuse, so a nullable timestamp column makes the first refresh look like a replay and revokes the owner's whole token set. And `RefreshTokenStore.consume` must be **atomic** — one conditional write (`UPDATE … WHERE consumed_at IS NULL`) that returns `true` only to the caller that flipped it — or two concurrent refreshes with the same token both succeed. `AuthCodeStore.consume` must be atomic for the same reason: one `DELETE … RETURNING` that hands the code only to the caller that removed it, or two concurrent token requests with one code both get tokens.

## Deferred consent screens

Use `createPendingConsentOnAuthorize` when the consent page lives outside the authorization server. `/authorize` validates the client and `redirect_uri`, stores the request server-side, and sends the user to the consent page with only an opaque `consent_request` id. The page loads what it shows with `getConsentRequest` and records the approval with `approveConsentRequest`, which returns the `/authorize` URL to resume, carrying a one-time secret. The resumed request is approved only when it presents that secret and is identical to the one the user approved, and the approval is single-use: the client that started the request holds its id too, so the id alone must never redeem it. Four rules keep that page safe.

**Render only the server-held request.** A consent page that reads `client_id`, `redirect_uri` or a display name from its own URL shows whatever an attacker put in the link they sent, and an approval keyed by the PKCE challenge alone can then be redeemed by the attacker's own client. `createRedirectConsentOnAuthorize` works that way and is deprecated.

**Show the redirect as the fact, the name as a claim.** Dynamic client registration lets anyone choose `client_name` and `logo_uri`; the registered `redirect_uri` is where the code goes. Show its host, and warn when it is not one you recognise.

**Never navigate to `redirect_uri` from the page.** Navigate to the `/authorize` URL `approveConsentRequest` returns; the server re-validates everything there. On cancel, call `denyConsentRequest` and render a terminal "nothing was connected" state; losing the OAuth-conformant `error=access_denied` redirect is the correct trade.

**Render sign-in in place.** If the consent route redirects an unauthenticated visitor to `/login`, the consent id has to be carried there and back through a redirect chain where it can land in logs or a `Referer` header. Render the sign-in form on the consent route instead.

## Scopes

Advertise the scopes your server issues via `scopesSupported`, and grant a subset per request in `onAuthorize`. Enforcement happens on the **resource server** that consumes the tokens: use `authMiddleware`'s `oauth` strategy with `requiredScopes` (from `@ttoss/http-server-auth`) to gate an endpoint, or check scopes per-route in your handler. The same option flows through `createMcpRouter`'s `auth` — see [MCP Server with OAuth](/docs/engineering/guidelines/mcp-server-oauth#enforcing-scopes).

## Related

Pair this with [MCP Server with OAuth](/docs/engineering/guidelines/mcp-server-oauth) when the tokens you issue protect an MCP server, and with [OAuth Client](/docs/engineering/guidelines/oauth-third-party-client) for the inverse role — your app consuming a third-party provider's tokens.
