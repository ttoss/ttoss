import type { OAuthHandlers, OAuthServerOptions } from './oauthServerTypes';

export const joinUrl = (issuer: string, path: string): string => {
  return `${issuer.replace(/\/$/, '')}${path}`;
};

/** The grants the server can honour: `refresh_token` only with `onRefreshToken`. */
export const supportedGrantTypes = (options: OAuthServerOptions): string[] => {
  return options.onRefreshToken
    ? ['authorization_code', 'refresh_token']
    : ['authorization_code'];
};

/** Endpoint paths with every default applied. */
export const resolveOAuthPaths = (
  options: OAuthServerOptions
): OAuthHandlers['paths'] => {
  return {
    authorize: '/authorize',
    token: '/token',
    register: '/register',
    revoke: '/revoke',
    jwks: '/.well-known/jwks.json',
    ...Object.fromEntries(
      Object.entries(options.endpoints ?? {}).filter(([, path]) => {
        return path !== undefined;
      })
    ),
  };
};

/** How a client authenticates at the token and revocation endpoints. */
export const CLIENT_AUTH_METHODS = [
  'client_secret_basic',
  'client_secret_post',
  'none',
];

/**
 * The RFC 8414 Authorization Server Metadata document. `jwks_uri` appears only
 * with `signing`, and `revocation_endpoint` only with `onRevokeToken`, since
 * only then does the server serve them.
 */
export const authorizationServerMetadataDocument = (args: {
  options: OAuthServerOptions;
  paths: OAuthHandlers['paths'];
}): Record<string, unknown> => {
  const { options, paths } = args;
  const { issuer, scopesSupported, signing } = options;
  return {
    issuer,
    authorization_endpoint: joinUrl(issuer, paths.authorize),
    token_endpoint: joinUrl(issuer, paths.token),
    registration_endpoint: joinUrl(issuer, paths.register),
    response_types_supported: ['code'],
    grant_types_supported: supportedGrantTypes(options),
    code_challenge_methods_supported: ['S256'],
    token_endpoint_auth_methods_supported: CLIENT_AUTH_METHODS,
    ...(options.onRevokeToken
      ? {
          revocation_endpoint: joinUrl(issuer, paths.revoke),
          revocation_endpoint_auth_methods_supported: CLIENT_AUTH_METHODS,
        }
      : {}),
    ...(scopesSupported ? { scopes_supported: scopesSupported } : {}),
    ...(signing ? { jwks_uri: joinUrl(issuer, paths.jwks) } : {}),
  };
};
