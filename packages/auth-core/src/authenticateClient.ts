import { timingSafeStringEqual } from './oauth';
import type {
  ClientStore,
  OAuthClient,
  OAuthRequest,
} from './oauthServerTypes';

/** Narrows an untyped request value to a string, or `undefined`. */
export const asString = (value: unknown): string | undefined => {
  return typeof value === 'string' ? value : undefined;
};

const BASE64 =
  /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

const decodePercentEncoded = (value: string): string | null => {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
};

/**
 * Parses the credentials of an `Authorization: Basic` header value (RFC 6749
 * §2.3.1: base64 of the percent-encoded `client_id:client_secret`). Returns
 * `null` on any malformed input, so a caller cannot throw on one.
 */
export const parseBasicCredentials = (
  credentials: string
): { clientId: string; clientSecret: string } | null => {
  if (!credentials || !BASE64.test(credentials)) {
    return null;
  }
  const decoded = Buffer.from(credentials, 'base64').toString();
  const separatorIndex = decoded.indexOf(':');
  if (separatorIndex === -1) {
    return null;
  }
  const clientId = decodePercentEncoded(decoded.slice(0, separatorIndex));
  const clientSecret = decodePercentEncoded(decoded.slice(separatorIndex + 1));
  if (!clientId || clientSecret === null) {
    return null;
  }
  return { clientId, clientSecret };
};

/**
 * Authenticates the client at the token endpoint via `client_secret_basic`
 * (Authorization header), `client_secret_post` (body), or `none` (public,
 * PKCE-only). Returns the client, or `undefined` when authentication fails,
 * including on a malformed Basic header: it never falls back to the body.
 */
export const authenticateClient = async (
  request: OAuthRequest,
  clientStore: ClientStore
): Promise<OAuthClient | undefined> => {
  let clientId = asString(request.body.client_id);
  let clientSecret = asString(request.body.client_secret);

  const [scheme, ...rest] = (request.headers.authorization ?? '').split(' ');
  if (scheme.toLowerCase() === 'basic') {
    const basic = parseBasicCredentials(rest.join(' ').trim());
    if (!basic) {
      return undefined;
    }
    ({ clientId, clientSecret } = basic);
  }

  if (!clientId) {
    return undefined;
  }

  const client = await clientStore.get(clientId);
  if (!client) {
    return undefined;
  }

  /**
   * Confidential clients must present the matching secret. A store that keeps
   * secrets hashed at rest owns the comparison — it cannot return the raw value
   * for the engine to compare. Otherwise fall back to comparing the recoverable
   * `client_secret` the store returned, in constant time.
   */
  const secretVerified = clientStore.verifyClientSecret
    ? await clientStore.verifyClientSecret({ clientId, clientSecret })
    : !client.client_secret ||
      timingSafeStringEqual(client.client_secret, clientSecret);

  if (!secretVerified) {
    return undefined;
  }

  return client;
};
