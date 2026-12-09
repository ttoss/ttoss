import {
  createRemoteJWKSet,
  customFetch,
  type FetchImplementation,
  type JWTPayload,
  jwtVerify,
} from 'jose';

import { discoverOidcConfiguration, type OidcFetch } from './discovery';

/** Options for {@link createOidcVerifier}. */
export interface CreateOidcVerifierOptions {
  /**
   * The OIDC issuer URL (e.g. `https://login.microsoftonline.com/<tenant>/v2.0`
   * for Entra ID, or `https://<domain>.okta.com/oauth2/default` for Okta).
   * Unless `jwksUri` is given, the provider's
   * `/.well-known/openid-configuration` document is fetched from this URL to
   * discover its JWKS endpoint. The token's `iss` claim must match it exactly.
   */
  issuer: string;
  /** The provider's JWKS endpoint; when given, discovery is skipped. */
  jwksUri?: string;
  /** The token's `aud` claim must contain this value, or one of these. */
  audience?: string | string[];
  /**
   * Requests the discovery document and the JWKS; defaults to the global
   * `fetch`. Pass a guarded fetch when the issuer is configured by a tenant.
   */
  fetch?: OidcFetch;
}

/** jose reads only `status` and `json()` from the JWKS response. */
const toJoseFetch = (fetchImpl: OidcFetch): FetchImplementation => {
  return async (url, init) => {
    const response = await fetchImpl(url, {
      method: init.method,
      headers: Object.fromEntries(init.headers),
      redirect: init.redirect,
      signal: init.signal,
    });
    if (response.status !== 200) {
      return new Response(null, { status: response.status });
    }
    return Response.json(await response.json());
  };
};

/**
 * Builds a token verifier for any standards-compliant OIDC provider (Entra
 * ID, Okta, Auth0, Google, …) with no manual JWKS wiring: the provider's
 * signing keys are discovered from its `/.well-known/openid-configuration`
 * document (or read from `jwksUri`) and cached, key rotation is handled
 * transparently, and the token's signature, issuer, expiry and, when
 * `audience` is given, audience are verified before the payload is returned.
 *
 * The returned function matches the `verifyToken` shape expected by
 * `McpAuthOptions` in `@ttoss/http-server-mcp` — pass it directly as
 * `auth.verifyToken`.
 *
 * Discovery runs once per verifier instance — create one verifier at
 * startup and reuse it across requests rather than calling this per request.
 *
 * @example
 * ```typescript
 * import { createOidcVerifier } from '@ttoss/auth-core/oidc';
 * import { createMcpRouter } from '@ttoss/http-server-mcp';
 *
 * const verifyToken = createOidcVerifier({
 *   issuer: 'https://login.microsoftonline.com/<tenant>/v2.0',
 * });
 *
 * const mcpRouter = createMcpRouter(mcpServer, {
 *   auth: {
 *     verifyToken,
 *     resourceIndicator: 'https://mcp.example.com',
 *   },
 * });
 * ```
 */
export const createOidcVerifier = (
  options: CreateOidcVerifierOptions
): ((token: string) => Promise<JWTPayload>) => {
  const { issuer, jwksUri, audience, fetch: fetchImpl } = options;
  const jwksOptions = fetchImpl
    ? { [customFetch]: toJoseFetch(fetchImpl) }
    : undefined;

  const resolveJwksUri = async (): Promise<string> => {
    if (jwksUri) return jwksUri;
    const discovered = await discoverOidcConfiguration({
      issuer,
      fetch: fetchImpl,
    });
    return discovered.jwksUri;
  };

  let jwksSetPromise:
    Promise<ReturnType<typeof createRemoteJWKSet>> | undefined;

  const getJwks = (): Promise<ReturnType<typeof createRemoteJWKSet>> => {
    if (!jwksSetPromise) {
      jwksSetPromise = resolveJwksUri().then((uri) => {
        return createRemoteJWKSet(new URL(uri), jwksOptions);
      });
      // Reset on failure so a transient discovery error doesn't permanently
      // wedge the verifier — the next call retries discovery.
      jwksSetPromise.catch(() => {
        jwksSetPromise = undefined;
      });
    }
    return jwksSetPromise;
  };

  return async (token: string): Promise<JWTPayload> => {
    const jwks = await getJwks();
    const { payload } = await jwtVerify(token, jwks, { issuer, audience });
    return payload;
  };
};
