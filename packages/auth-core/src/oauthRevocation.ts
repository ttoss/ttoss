import { asString, authenticateClient } from './authenticateClient';
import { invalidClient, oauthError } from './oauthErrors';
import type {
  OAuthRequest,
  OAuthResponse,
  OAuthServerOptions,
} from './oauthServerTypes';

/**
 * RFC 7009 token revocation. The client authenticates as at the token
 * endpoint; the answer is `200 {}` whether or not the app knew the token, so
 * revocation reveals nothing about it (§2.2). A body, because an adapter may
 * turn a bodiless answer into `204`.
 */
export const handleRevoke = async (args: {
  request: OAuthRequest;
  onRevokeToken: NonNullable<OAuthServerOptions['onRevokeToken']>;
  clientStore: OAuthServerOptions['clientStore'];
}): Promise<OAuthResponse> => {
  const { request, onRevokeToken, clientStore } = args;
  const client = await authenticateClient(request, clientStore);
  if (!client) {
    return invalidClient();
  }
  const token = asString(request.body.token);
  if (!token) {
    return oauthError(400, 'invalid_request', 'token is required');
  }
  const tokenTypeHint = asString(request.body.token_type_hint);
  await onRevokeToken({
    token,
    ...(tokenTypeHint === undefined ? {} : { tokenTypeHint }),
    client,
  });
  return { status: 200, body: {} };
};
