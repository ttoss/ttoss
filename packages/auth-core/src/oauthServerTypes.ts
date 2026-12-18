import type { SigningKeySet } from './signingKeySet';

// ---------------------------------------------------------------------------
// Runner-agnostic HTTP shapes
//
// The OAuth server logic (see ./oauthServer) is decoupled from any HTTP
// framework. An adapter (Koa via @ttoss/http-server, AWS API Gateway, …)
// translates its own request/response objects to and from these plain shapes.
// ---------------------------------------------------------------------------

/**
 * Neutral aliases for the two shapes below. They predate the email/password
 * flows in `./emailAuth`, which reuse them verbatim, so the `OAuth`-prefixed
 * names are kept as the originals and these read correctly at the newer call
 * sites.
 */
export type AuthHttpRequest = OAuthRequest;

export type AuthHttpResponse = OAuthResponse;

/** A normalized inbound HTTP request, framework-agnostic. */
export interface OAuthRequest {
  /** Query-string parameters (e.g. from `/authorize?client_id=...`). */
  query: Record<string, string | undefined>;
  /** Parsed request body (e.g. form-encoded `/token` or JSON `/register`). */
  body: Record<string, unknown>;
  /** Request headers, lower-cased keys recommended (e.g. `authorization`). */
  headers: Record<string, string | undefined>;
}

/**
 * A normalized outbound HTTP response. Either a JSON `body` with `status`, or a
 * `redirect` (302) — never both. Adapters apply this to their own response.
 */
export interface OAuthResponse {
  /** HTTP status code. Defaults to 200 when `redirect` is unset. */
  status: number;
  /** JSON-serializable response body. */
  body?: unknown;
  /** Response headers the adapter sets (e.g. `WWW-Authenticate`). */
  headers?: Record<string, string>;
  /** When set, the adapter should issue a 302 redirect to this URL. */
  redirect?: string;
}

// ---------------------------------------------------------------------------
// Client + store contracts (app-provided persistence)
// ---------------------------------------------------------------------------

/** Client metadata as submitted to Dynamic Client Registration (RFC 7591). */
export interface OAuthClientMetadata {
  /** Allowed redirect URIs. At least one is required for the auth-code flow. */
  redirect_uris: string[];
  /** Human-readable client name shown on consent screens. */
  client_name?: string;
  /** OAuth grant types the client will use. Defaults to auth-code + refresh. */
  grant_types?: string[];
  /** OAuth response types the client will use. Defaults to `['code']`. */
  response_types?: string[];
  /**
   * Client authentication method at the token endpoint. `'none'` registers a
   * public client (no secret issued); anything else registers a confidential
   * client and a `client_secret` is generated.
   */
  token_endpoint_auth_method?: string;
  /** Space-separated scopes the client may request. */
  scope?: string;
  [key: string]: unknown;
}

/** A registered OAuth client as persisted by the app's {@link ClientStore}. */
export interface OAuthClient extends OAuthClientMetadata {
  /** Unique client identifier issued by the authorization server. */
  client_id: string;
  /** Client secret for confidential clients. Absent for public clients. */
  client_secret?: string;
  /** Unix timestamp (seconds) when the client was registered. */
  client_id_issued_at?: number;
}

/**
 * App-provided store for OAuth clients. The core owns protocol mechanics; the
 * app owns persistence (DynamoDB, Postgres, in-memory, …).
 */
export interface ClientStore {
  /**
   * Look up a client by its `client_id`. Return `undefined` if unknown.
   *
   * A store that implements {@link ClientStore.verifyClientSecret} should omit
   * `client_secret` from the returned document — the core never needs the raw
   * value, and leaving it out keeps it from reaching consent screens or logs.
   */
  get: (
    clientId: string
  ) => Promise<OAuthClient | undefined> | OAuthClient | undefined;
  /** Persist a newly registered client. */
  register: (client: OAuthClient) => Promise<void> | void;
  /**
   * Verifies a `client_secret` presented at the token endpoint. Implement this
   * to keep secrets hashed at rest: the core hands over the presented value and
   * the store compares it against its own stored form, so the raw secret never
   * has to be recoverable.
   *
   * Return `true` for a public client (one registered with
   * `token_endpoint_auth_method: 'none'`, which has no secret to present), and
   * `false` for an unknown `client_id`.
   *
   * When omitted, the core falls back to a constant-time comparison against the
   * `client_secret` returned by {@link ClientStore.get} — which requires the
   * store to keep the secret recoverable.
   */
  verifyClientSecret?: (args: {
    /** The `client_id` being authenticated. */
    clientId: string;
    /** The secret presented by the client, absent when none was sent. */
    clientSecret: string | undefined;
  }) => Promise<boolean> | boolean;
}

/**
 * A short-lived authorization code with its bound PKCE challenge and the
 * details needed to issue tokens when the code is later exchanged.
 */
export interface StoredAuthorizationCode {
  /** The opaque authorization code value. */
  code: string;
  /** The `client_id` the code was issued to. */
  clientId: string;
  /** The redirect URI the code was issued for (must match on exchange). */
  redirectUri: string;
  /** The PKCE `code_challenge` (S256) bound to this code. */
  codeChallenge: string;
  /** The scopes granted to this code. */
  scopes: string[];
  /** The authenticated end-user subject identifier. */
  subject: string;
  /** Unix timestamp (milliseconds) after which the code is invalid. */
  expiresAt: number;
}

/**
 * App-provided store for authorization codes. Codes are single-use and
 * short-lived; the app decides where to persist them.
 */
export interface AuthCodeStore {
  /** Persist an authorization code. */
  save: (code: StoredAuthorizationCode) => Promise<void> | void;
  /**
   * Atomically remove an authorization code and return it, or `undefined` if
   * it is unknown or already redeemed. Of any concurrent calls with one code,
   * only one gets it — in Postgres, one `DELETE … WHERE code_hash = $1
   * RETURNING *` — so two token requests cannot both redeem it (RFC 6749
   * §4.1.2).
   */
  consume: (
    code: string
  ) =>
    | Promise<StoredAuthorizationCode | undefined>
    | StoredAuthorizationCode
    | undefined;
}

/**
 * A persisted refresh token, stored by its hash (never the plaintext value) so
 * a store compromise does not leak usable tokens. Owned by the
 * {@link RefreshTokenStore}; minted and rotated by `createRefreshRotation`.
 */
export interface StoredRefreshToken {
  /** SHA-256 hash (hex) of the opaque refresh token. Plaintext is never stored. */
  tokenHash: string;
  /** The `client_id` the token was issued to. */
  clientId: string;
  /** The authenticated end-user subject identifier. */
  subject: string;
  /** The scopes granted to this token. */
  scopes: string[];
  /** Unix timestamp (milliseconds) after which the token is invalid. */
  expiresAt: number;
  /**
   * Unix timestamp (milliseconds) when the token was rotated (consumed). A
   * consumed token that is presented again signals reuse (theft or a replay)
   * and triggers revocation of the owner's whole token set.
   */
  consumedAt?: number;
  /**
   * The session the token belongs to: a login starts a family and every
   * rotation stays in it. `createRefreshRotation` with `revokeOnReuse:
   * 'family'` revokes it on reuse.
   */
  familyId?: string;
}

/**
 * App-provided store for refresh tokens, backing OAuth 2.1 rotation. The store
 * is pure persistence — the rotation mechanics (single-use, expiry, reuse
 * detection) live in `createRefreshRotation`. Back it with DynamoDB, Postgres,
 * in-memory, … The "owner" of a token is the `(clientId, subject)` pair.
 */
export interface RefreshTokenStore {
  /** Persist a refresh token, upserting by `tokenHash`. */
  save: (token: StoredRefreshToken) => Promise<void> | void;
  /** Look up a refresh token by its hash. Return `undefined` if unknown. */
  get: (
    tokenHash: string
  ) => Promise<StoredRefreshToken | undefined> | StoredRefreshToken | undefined;
  /**
   * Atomically mark a live token consumed, returning `true` only to the call
   * that flipped it. A token already consumed (or unknown) returns `false`.
   *
   * This is the single-use guarantee: two concurrent refreshes with the same
   * token can both `get` it before either writes, so the check-then-write has
   * to happen in one step — in Postgres, `UPDATE … SET consumed_at = $at WHERE
   * token_hash = $1 AND consumed_at IS NULL` and report whether a row changed.
   * Rotation treats `false` as reuse and revokes the owner's chain.
   */
  consume: (args: {
    tokenHash: string;
    /** Unix timestamp (milliseconds) to record as `consumedAt`. */
    at: number;
  }) => Promise<boolean> | boolean;
  /** Remove a single refresh token by its hash. */
  delete: (tokenHash: string) => Promise<void> | void;
  /**
   * Remove every refresh token belonging to an owner. Called on reuse detection
   * to revoke the entire chain (the live token included), forcing re-auth.
   */
  deleteByOwner: (owner: {
    clientId: string;
    subject: string;
  }) => Promise<void> | void;
  /**
   * Remove every refresh token of a family. Needed only by
   * `createRefreshRotation` with `revokeOnReuse: 'family'`.
   */
  deleteByFamily?: (familyId: string) => Promise<void> | void;
}

/**
 * A persisted opaque access token, stored by its hash (never the plaintext
 * value) so a store compromise does not leak usable tokens. The same shape
 * backs both OAuth access tokens and long-lived personal API keys; mint the
 * opaque value with `generateApiToken` and persist only its `tokenHash`.
 */
export interface StoredAccessToken {
  /** SHA-256 hash (hex) of the opaque token. Plaintext is never stored. */
  tokenHash: string;
  /** The `client_id` the token was issued to. */
  clientId: string;
  /** The authenticated end-user subject identifier. */
  subject: string;
  /** The scopes granted to the token. */
  scopes: string[];
  /**
   * Unix timestamp (milliseconds) after which the token is invalid, or `null`
   * for a token that never expires. `null` is an explicit opt-in for personal
   * API keys; OAuth access tokens should always set a short lifetime.
   */
  expiresAt: number | null;
  /** Unix timestamp (milliseconds) the token was last presented, for auditing. */
  lastUsedAt?: number;
  /**
   * Masked prefix safe to display in listing UIs (e.g. `"oca_3f2a…"`). Set at
   * issuance from `generateApiToken`'s return value; never recomputable from
   * the hash alone. Omit for tokens minted without a display prefix.
   */
  displayPrefix?: string;
  /**
   * Unix timestamp (milliseconds) when the token was created. Set at issuance;
   * used by listing UIs to show "created on" dates.
   */
  createdAt?: number;
}

/**
 * App-provided store for opaque access tokens, looked up by hash. The store is
 * pure persistence — the verification mechanics (expiry, default-deny) live in
 * `createAccessTokenVerifier`. Back it with DynamoDB, Postgres, in-memory, …
 *
 * Storing the hash, not the token, is a contract: a store compromise yields no
 * usable credentials. Revocation is first-class — `delete` kills one token;
 * `deleteBySubject` kills every token for a user (offboarding, compromise).
 */
export interface AccessTokenStore {
  /** Persist an access token, upserting by `tokenHash`. */
  save: (token: StoredAccessToken) => Promise<void> | void;
  /** Look up an access token by its hash. Return `undefined` if unknown. */
  get: (
    tokenHash: string
  ) => Promise<StoredAccessToken | undefined> | StoredAccessToken | undefined;
  /** Remove a single access token by its hash (revoke one session/key). */
  delete: (tokenHash: string) => Promise<void> | void;
  /**
   * Remove every access token for a subject. Called to revoke all of a user's
   * access at once on offboarding or suspected compromise.
   */
  deleteBySubject: (subject: string) => Promise<void> | void;
  /**
   * Record the time a token was last presented. Optional and fire-and-forget:
   * implementations MUST NOT block or fail verification on this write, and
   * SHOULD use a writable client (never a read-only replica).
   */
  touchLastUsed?: (args: {
    tokenHash: string;
    lastUsedAt: number;
  }) => Promise<void> | void;
  /**
   * Return every token belonging to a subject, for "your authorized
   * apps / personal API keys" listing UIs. Optional; `createMemoryAccessTokenStore`
   * implements this.
   */
  listBySubject?: (
    subject: string
  ) => Promise<StoredAccessToken[]> | StoredAccessToken[];
}

// ---------------------------------------------------------------------------
// Hook contracts (app-owned token minting, login/consent, refresh validation)
// ---------------------------------------------------------------------------

/** Tokens returned by the app's {@link OAuthServerOptions.issueTokens} hook. */
export interface IssuedTokens {
  /** The access token string (JWT, opaque, …). */
  accessToken: string;
  /** Optional refresh token enabling the `refresh_token` grant. */
  refreshToken?: string;
  /** Access token lifetime in seconds, surfaced as `expires_in`. */
  expiresIn?: number;
  /** Granted scopes as a space-separated string. Defaults to the bound scopes. */
  scope?: string;
}

/** Arguments passed to {@link OAuthServerOptions.issueTokens}. */
export interface IssueTokensArgs {
  /** The authenticated end-user subject identifier. */
  subject: string;
  /** The scopes granted to the token. */
  scopes: string[];
  /** The client the tokens are being issued to. */
  client: OAuthClient;
  /**
   * The resource (RFC 8707) the access token is for — the server's
   * `resource` option, set only when that option is. Put it in the token's
   * `aud` claim so resource servers that check their audience (such as
   * `@ttoss/http-server-mcp`'s `resourceIndicator`) accept it.
   */
  resource?: string;
  /**
   * On a refresh, the family of the token it rotates, as `onRefreshToken`
   * returned it: pass it to `RefreshRotation.issue` so the successor stays in
   * the session.
   */
  familyId?: string;
}

/** The validated authorization request passed to the consent/login hook. */
export interface AuthorizeRequest {
  /** The requesting `client_id`. */
  clientId: string;
  /** The validated redirect URI. */
  redirectUri: string;
  /** The requested scopes. */
  scopes: string[];
  /** Opaque CSRF/state value to echo back on redirect. */
  state?: string;
  /** The PKCE `code_challenge`. */
  codeChallenge: string;
  /** The PKCE challenge method (always `'S256'`). */
  codeChallengeMethod: string;
}

/** Arguments passed to {@link OAuthServerOptions.onAuthorize}. */
export interface OnAuthorizeArgs {
  /** The resolved client making the request. */
  client: OAuthClient;
  /** The validated authorization request. */
  request: AuthorizeRequest;
  /**
   * The inbound request headers, so the app can read its own session cookie
   * to decide whether the user is authenticated. Runner-agnostic: there is no
   * framework context here.
   */
  headers: Record<string, string | undefined>;
  /**
   * The raw `/authorize` query string, so a hook can read parameters the
   * engine does not model (RFC 8707 `resource`, a consent-resume id).
   */
  query?: Record<string, string | undefined>;
}

/**
 * Result of the app's consent/login hook.
 *
 * `approved: true` issues a code and redirects back to the client. When the
 * user is not authenticated, return `approved: false` with a `redirect` to your
 * own login page (the adapter performs the redirect), or a `status`/`body` to
 * render an inline response.
 */
export type OnAuthorizeResult =
  | { approved: true; subject: string; scopes?: string[] }
  | { approved: false; redirect?: string; status?: number; body?: unknown };

/** Arguments passed to {@link OAuthServerOptions.onRefreshToken}. */
export interface OnRefreshTokenArgs {
  /** The refresh token presented by the client. */
  refreshToken: string;
  /** The authenticated client. */
  client: OAuthClient;
  /** Scopes requested in the refresh request (may be empty). */
  scopes: string[];
}

/** Arguments passed to {@link OAuthServerOptions.onRevokeToken}. */
export interface OnRevokeTokenArgs {
  /** The token the client asks to revoke (RFC 7009 `token`). */
  token: string;
  /** The client's `token_type_hint` (`refresh_token`, `access_token`), if sent. */
  tokenTypeHint?: string;
  /** The authenticated client making the request. */
  client: OAuthClient;
}

/** Result of validating a refresh token. Return `undefined` to reject. */
export type OnRefreshTokenResult =
  { subject: string; scopes: string[]; familyId?: string } | undefined;

/**
 * Built-in access-token minting with an asymmetric key, so an app needs no
 * signing code of its own and a third party verifies tokens through the
 * advertised `jwks_uri` alone.
 */
export interface AccessTokenSigningOptions {
  /** The keys to sign with and publish — see `createSigningKeySet`. */
  keySet: SigningKeySet;
  /**
   * Access-token lifetime in seconds, surfaced as `expires_in`. Keep the key
   * set's `retiredKeyTtl` at least this long, so rotating a key never
   * invalidates a live token.
   * @default 3600
   */
  accessTokenTtl?: number;
  /**
   * Extra claims for the access token (tenant, roles, …). The registered
   * claims — `iss`, `sub`, `aud`, `exp`, `iat`, `jti`, `scope`, `client_id` —
   * are set by the engine and cannot be overridden from here.
   */
  claims?: (
    args: IssueTokensArgs
  ) => Promise<Record<string, unknown>> | Record<string, unknown>;
  /**
   * Mints the refresh token returned beside the access token — typically
   * `createRefreshRotation(...).issue`. Omit it to issue access tokens only.
   */
  issueRefreshToken?: (
    args: IssueTokensArgs
  ) => Promise<string | undefined> | string | undefined;
}

/** Configuration for {@link createOAuthHandlers}. */
export interface OAuthServerOptions {
  /** The authorization server's issuer identifier (its base URL). */
  issuer: string;
  /** App-provided store for dynamic clients. */
  clientStore: ClientStore;
  /** App-provided store for short-lived authorization codes. */
  authCodeStore: AuthCodeStore;
  /**
   * App-owned token minting: the engine hands you the subject/scopes/client
   * and you return the tokens. Optional when `signing` is set, which mints an
   * asymmetric JWT itself; when both are set, this one mints and `signing`
   * only publishes the JWKS. One of the two is required.
   */
  issueTokens?: (args: IssueTokensArgs) => Promise<IssuedTokens> | IssuedTokens;
  /**
   * Asymmetric signing keys. When set, the server publishes them at the JWKS
   * endpoint, advertises it as `jwks_uri` in its RFC 8414 metadata, and — when
   * `issueTokens` is omitted — mints RFC 9068 access tokens (`typ: at+jwt`)
   * carrying `iss`, `sub`, `aud` (the `resource`, or the issuer when unset),
   * `exp`, `iat`, `jti`, `scope`, `client_id` and the app's extra `claims`.
   */
  signing?: AccessTokenSigningOptions;
  /**
   * App-owned login/consent. Called on every authorize request; return the
   * authenticated subject to approve, or `{ approved: false, redirect }` to send
   * the user to your own login/consent UI.
   */
  onAuthorize: (
    args: OnAuthorizeArgs
  ) => Promise<OnAuthorizeResult> | OnAuthorizeResult;
  /**
   * App-owned refresh-token validation. Required to support the `refresh_token`
   * grant; when omitted, refresh requests get `unsupported_grant_type`.
   */
  onRefreshToken?: (
    args: OnRefreshTokenArgs
  ) => Promise<OnRefreshTokenResult> | OnRefreshTokenResult;
  /**
   * App-owned token revocation (RFC 7009). When set, the server serves the
   * revocation endpoint and advertises it as `revocation_endpoint`. Revoke the
   * token only when it was issued to `client`, and do nothing for a token you
   * do not know: the endpoint answers `200 {}` either way, so a caller learns
   * nothing about the token. `RefreshRotation.revoke` handles refresh tokens.
   */
  onRevokeToken?: (args: OnRevokeTokenArgs) => Promise<void> | void;
  /** Scopes advertised in discovery metadata (`scopes_supported`). */
  scopesSupported?: string[];
  /**
   * The resource this server issues tokens for. When set:
   *
   * - {@link OAuthHandlers.protectedResourceMetadata} is served, pairing this
   *   resource URL with the issuer as its authorization server (RFC 9728),
   *   with `scopesSupported` as its `scopes_supported`.
   * - A `resource` parameter (RFC 8707) on `/authorize` or `/token` must name
   *   it, else the request fails with `invalid_target`.
   * - `issueTokens` receives it as `resource`, to bind the token's audience.
   *
   * When unset, `resource` parameters are ignored.
   */
  resource?: string;
  /**
   * Authorization code lifetime in seconds.
   * @default 600
   */
  authorizationCodeTtl?: number;
  /** Override the default endpoint paths. */
  endpoints?: {
    /** @default '/authorize' */
    authorize?: string;
    /** @default '/token' */
    token?: string;
    /** @default '/register' */
    register?: string;
    /** @default '/revoke' */
    revoke?: string;
    /** @default '/.well-known/jwks.json' */
    jwks?: string;
  };
}

/** The runner-agnostic OAuth server handlers returned by {@link createOAuthHandlers}. */
export interface OAuthHandlers {
  /** Resolved endpoint paths, for an adapter to mount routes on. */
  paths: {
    authorize: string;
    token: string;
    register: string;
    revoke: string;
    jwks: string;
  };
  /** RFC 8414 Authorization Server Metadata response. */
  authorizationServerMetadata: () => OAuthResponse;
  /** RFC 9728 Protected Resource Metadata response, or `undefined` if `resource` is unset. */
  protectedResourceMetadata: () => OAuthResponse | undefined;
  /** The JWKS document (RFC 7517), or `undefined` when `signing` is unset. */
  jwks: () => OAuthResponse | undefined;
  /** Handle a `GET /authorize` request. */
  authorize: (request: OAuthRequest) => Promise<OAuthResponse>;
  /** Handle a `POST /token` request (authorization_code + refresh_token grants). */
  token: (request: OAuthRequest) => Promise<OAuthResponse>;
  /** Handle a `POST /register` request (Dynamic Client Registration, RFC 7591). */
  register: (request: OAuthRequest) => Promise<OAuthResponse>;
  /**
   * Handle a `POST /revoke` request (Token Revocation, RFC 7009). Present only
   * when `onRevokeToken` is set.
   */
  revoke?: (request: OAuthRequest) => Promise<OAuthResponse>;
}
