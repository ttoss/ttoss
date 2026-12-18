import type { OAuthResponse } from './oauthServerTypes';

export const oauthError = (
  status: number,
  error: string,
  description: string
): OAuthResponse => {
  return { status, body: { error, error_description: description } };
};

/**
 * RFC 6749 §5.2: a 401 `invalid_client` carries a `WWW-Authenticate` challenge
 * for the scheme the token endpoint accepts.
 */
export const invalidClient = (): OAuthResponse => {
  return {
    ...oauthError(401, 'invalid_client', 'client authentication failed'),
    headers: { 'WWW-Authenticate': 'Basic' },
  };
};
