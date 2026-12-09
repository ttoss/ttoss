/** RFC 8414 `token_endpoint_auth_method` values this client can send. */
export type TokenEndpointAuthMethod =
  'client_secret_post' | 'client_secret_basic' | 'none';

/** The answer of an {@link OAuthFetch}: the part of `Response` the client reads. */
export interface OAuthFetchResponse {
  ok: boolean;
  status: number;
  headers: { get: (name: string) => string | null };
  body: {
    getReader(): {
      read(): Promise<
        { done: true; value?: unknown } | { done: false; value: Uint8Array }
      >;
      cancel(): Promise<void>;
    };
  } | null;
}

/**
 * The part of `fetch` the client uses, so the global `fetch` and a guarded one
 * such as `@ttoss/egress`'s `egressFetch` both fit without a cast.
 */
export type OAuthFetch = (
  input: string,
  init: {
    method: string;
    headers: Record<string, string>;
    body: URLSearchParams;
  }
) => Promise<OAuthFetchResponse>;

/**
 * Overrides for providers that deviate from the RFC 6749 parameter names and
 * conventions. Every field is optional; unset fields fall back to the standard
 * OAuth 2.0 defaults.
 */
export interface ProviderParamOverrides {
  /** Parameter name carrying the client identifier. Default: `client_id`. */
  clientId?: string;
  /** Parameter name carrying the client secret. Default: `client_secret`. */
  clientSecret?: string;
  /** Separator used to join multiple scopes into one string. Default: `' '`. */
  scopeSeparator?: string;
  /** `grant_type` value sent when refreshing a token. Default: `refresh_token`. */
  refreshGrantType?: string;
}

/**
 * Normalized token response returned by every client method that talks to the
 * provider's token endpoint. `raw` preserves provider-specific fields (e.g.
 * TikTok's `open_id`) that the generic shape does not model.
 */
export interface TokenResponse {
  /** Short-lived access token used to call the provider's API. */
  accessToken: string;
  /** Long-lived token used to obtain new access tokens; `null` when not issued. */
  refreshToken: string | null;
  /** Lifetime of the access token, in seconds; `null` when not stated. */
  expiresIn: number | null;
  /** Granted scopes; `null` when the provider does not state them. */
  scope: string[] | null;
  /** Untouched JSON body from the provider, for provider-specific fields. */
  raw: Record<string, unknown>;
}

/**
 * Maps a raw token endpoint JSON body to a {@link TokenResponse}. Supply this on
 * {@link OAuthProvider} when a provider names its token fields differently from
 * the OAuth 2.0 defaults (`access_token`, `refresh_token`, `expires_in`).
 */
export type TokenResponseParser = (
  raw: Record<string, unknown>
) => TokenResponse;

/**
 * Configuration for a third-party OAuth 2.0 provider. This is the generic,
 * provider-agnostic shape consumed by {@link createOAuthClient}. Pre-built
 * presets (e.g. `createTikTokClient`) assemble this for you.
 */
export interface OAuthProvider {
  /** Authorization endpoint the user is redirected to in order to log in. */
  authorizationUrl: string;
  /** Token endpoint used for both code exchange and refresh. */
  tokenUrl: string;
  /** OAuth client identifier issued by the provider. */
  clientId: string;
  /** OAuth client secret issued by the provider; omit for a public client. */
  clientSecret?: string;
  /**
   * How the client authenticates at the token and revocation endpoints.
   * Default: `client_secret_post`. `none` is a public client (send PKCE).
   */
  tokenEndpointAuthMethod?: TokenEndpointAuthMethod;
  /** RFC 7009 revocation endpoint, for {@link OAuthClient.revokeToken}. */
  revocationUrl?: string;
  /**
   * The `fetch` every endpoint request goes through. Default: the global one.
   * Pass a guarded one when the endpoints are configured by tenants.
   */
  fetch?: OAuthFetch;
  /** Largest token endpoint answer read, in bytes. Default: 1 MiB. */
  maxResponseBytes?: number;
  /** Overrides for providers that deviate from RFC 6749 parameter names. */
  params?: ProviderParamOverrides;
  /** Custom parser for non-standard token endpoint responses. */
  parseTokenResponse?: TokenResponseParser;
}

/**
 * Plain, ORM-agnostic snapshot of a stored token. The package never persists
 * these records itself — the caller loads them (decrypting if stored encrypted)
 * and persists updates via the `onRefresh` callback.
 */
export interface TokenRecord {
  /** Current access token (plaintext). */
  accessToken: string;
  /** Current refresh token (plaintext). */
  refreshToken: string;
  /** Absolute time at which the access token expires. */
  accessTokenExpiresAt: Date;
}
