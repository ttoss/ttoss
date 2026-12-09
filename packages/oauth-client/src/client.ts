import { OAuthTokenError } from './errors';
import type {
  OAuthFetchResponse,
  OAuthProvider,
  TokenRecord,
  TokenResponse,
  TokenResponseParser,
} from './types';

/** Default safety window for lazy refresh: 2 hours. */
export const DEFAULT_REFRESH_WINDOW_MS = 2 * 60 * 60 * 1000;

/** Default cap on a token endpoint answer: 1 MiB. */
export const DEFAULT_MAX_RESPONSE_BYTES = 1024 * 1024;

const optionalString = (value: unknown): string | null => {
  return typeof value === 'string' && value !== '' ? value : null;
};

const optionalSeconds = (value: unknown): number | null => {
  const seconds = typeof value === 'string' ? Number(value) : value;
  return typeof seconds === 'number' && Number.isFinite(seconds)
    ? seconds
    : null;
};

const defaultParseTokenResponse: TokenResponseParser = (raw) => {
  const scope = optionalString(raw.scope);
  return {
    accessToken: optionalString(raw.access_token) ?? '',
    refreshToken: optionalString(raw.refresh_token),
    expiresIn: optionalSeconds(raw.expires_in),
    scope: scope ? scope.split(/\s+/).filter(Boolean) : null,
    raw,
  };
};

/** Options for {@link OAuthClient.buildAuthUrl}. */
export interface BuildAuthUrlOptions {
  /** Where the provider redirects the user back to after consent. */
  redirectUri: string;
  /**
   * Requested scope(s). An array is joined with the provider's separator; an
   * empty or absent scope sends no `scope` parameter.
   */
  scope?: string | string[];
  /** Opaque CSRF value (see `generateState`); persist it and verify it on callback. */
  state: string;
  /** PKCE S256 challenge (see `generatePkce`). */
  codeChallenge?: string;
  /** Extra provider-specific query parameters; a standard parameter always wins. */
  extraParams?: Record<string, string>;
}

/** Options for {@link OAuthClient.exchangeCode}. */
export interface ExchangeCodeOptions {
  /** Authorization code received on the callback. */
  code: string;
  /**
   * The `redirectUri` the authorization request carried; omit it when that
   * request named none, and no `redirect_uri` is sent (RFC 6749 §4.1.3).
   */
  redirectUri?: string;
  /** The PKCE verifier whose challenge went on the authorization URL. */
  codeVerifier?: string;
}

/** Options for {@link OAuthClient.getValidToken}. */
export interface GetValidTokenOptions {
  /** Refresh if the access token expires within this window. Default: 2h. */
  refreshWindowMs?: number;
  /** Called with the refreshed tokens so the caller can persist them. */
  onRefresh: (updated: TokenResponse) => Promise<void> | void;
}

/** Options for {@link OAuthClient.revokeToken}. */
export interface RevokeTokenOptions {
  token: string;
  tokenTypeHint?: 'access_token' | 'refresh_token';
}

/**
 * A configured OAuth 2.0 client bound to a single provider. Obtain one via
 * {@link createOAuthClient} or a provider preset (e.g. `createTikTokClient`).
 * Every endpoint failure throws {@link OAuthTokenError}.
 */
export interface OAuthClient {
  /** Build the provider's authorization URL to redirect the user to. */
  buildAuthUrl: (options: BuildAuthUrlOptions) => string;
  /** Exchange an authorization code for tokens at the token endpoint. */
  exchangeCode: (options: ExchangeCodeOptions) => Promise<TokenResponse>;
  /** Refresh an access token using a stored refresh token. */
  refreshAccessToken: (refreshToken: string) => Promise<TokenResponse>;
  /** Request a token for the client itself (`client_credentials`). */
  requestClientCredentialsToken: (options?: {
    scope?: string | string[];
  }) => Promise<TokenResponse>;
  /** Revoke a token at the provider's RFC 7009 endpoint. */
  revokeToken: (options: RevokeTokenOptions) => Promise<void>;
  /**
   * Return a valid access token, refreshing first if it expires within
   * `refreshWindowMs`. On refresh, `onRefresh` is awaited before returning so
   * the caller can persist the new tokens.
   */
  getValidToken: (
    record: TokenRecord,
    options: GetValidTokenOptions
  ) => Promise<string>;
}

/** The answer's text, refused past `maxBytes` without reading the rest. */
const readText = async (args: {
  response: OAuthFetchResponse;
  maxBytes: number;
}): Promise<string | null> => {
  const reader = args.response.body?.getReader();
  if (!reader) {
    return '';
  }
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    size += value.byteLength;
    if (size > args.maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString('utf8');
};

/** JSON, or a form-encoded body as some providers answer; `null` when neither. */
const parseBody = (args: {
  text: string;
  contentType: string | null;
}): Record<string, unknown> | null => {
  if (args.contentType?.includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(args.text));
  }
  try {
    const parsed: unknown = JSON.parse(args.text);
    return parsed !== null &&
      typeof parsed === 'object' &&
      !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
};

type Resolved = {
  provider: OAuthProvider;
  clientIdParam: string;
  clientSecretParam: string;
  refreshGrantType: string;
  parse: TokenResponseParser;
  authMethod: NonNullable<OAuthProvider['tokenEndpointAuthMethod']>;
  maxBytes: number;
  clientSecret: string;
  joinScope: (scope: string | string[]) => string;
};

const resolveParams = (provider: OAuthProvider) => {
  const scopeSeparator = provider.params?.scopeSeparator ?? ' ';
  return {
    clientIdParam: provider.params?.clientId ?? 'client_id',
    clientSecretParam: provider.params?.clientSecret ?? 'client_secret',
    refreshGrantType: provider.params?.refreshGrantType ?? 'refresh_token',
    joinScope: (scope: string | string[]) => {
      return Array.isArray(scope) ? scope.join(scopeSeparator) : scope;
    },
  };
};

const resolveProvider = (provider: OAuthProvider): Resolved => {
  const authMethod = provider.tokenEndpointAuthMethod ?? 'client_secret_post';
  const clientSecret = provider.clientSecret ?? '';
  if (authMethod !== 'none' && !clientSecret) {
    throw new TypeError(
      `@ttoss/oauth-client: ${authMethod} needs a clientSecret; use tokenEndpointAuthMethod 'none' for a public client.`
    );
  }
  return {
    ...resolveParams(provider),
    provider,
    parse: provider.parseTokenResponse ?? defaultParseTokenResponse,
    authMethod,
    maxBytes: provider.maxResponseBytes ?? DEFAULT_MAX_RESPONSE_BYTES,
    clientSecret,
  };
};

/** Client authentication goes on every endpoint request the same way. */
const authenticate = (args: {
  resolved: Resolved;
  body: Record<string, string>;
}) => {
  const { resolved } = args;
  const headers: Record<string, string> = {
    'Content-Type': 'application/x-www-form-urlencoded',
    Accept: 'application/json',
  };
  const params = new URLSearchParams(args.body);
  if (resolved.authMethod === 'client_secret_basic') {
    // RFC 6749 §2.3.1: each part is form-encoded before the Basic encoding.
    const credentials = `${encodeURIComponent(resolved.provider.clientId)}:${encodeURIComponent(resolved.clientSecret)}`;
    headers.Authorization = `Basic ${Buffer.from(credentials).toString('base64')}`;
  } else {
    params.set(resolved.clientIdParam, resolved.provider.clientId);
    if (resolved.authMethod === 'client_secret_post') {
      params.set(resolved.clientSecretParam, resolved.clientSecret);
    }
  }
  return { headers, body: params };
};

const refusal = (args: {
  status: number;
  data: Record<string, unknown> | null;
  detail?: string;
}) => {
  return new OAuthTokenError({
    status: args.status,
    error: optionalString(args.data?.error),
    description: optionalString(args.data?.error_description),
    detail: args.detail,
  });
};

const post = async (args: {
  resolved: Resolved;
  url: string;
  body: Record<string, string>;
}): Promise<{
  status: number;
  ok: boolean;
  data: Record<string, unknown> | null;
}> => {
  const { resolved } = args;
  const response = await (resolved.provider.fetch ?? fetch)(args.url, {
    method: 'POST',
    ...authenticate({ resolved, body: args.body }),
  });
  const text = await readText({ response, maxBytes: resolved.maxBytes });
  if (text === null) {
    throw new OAuthTokenError({
      status: response.status,
      error: null,
      description: null,
      detail: `answer larger than ${resolved.maxBytes} bytes`,
    });
  }
  const data = parseBody({
    text,
    contentType: response.headers.get('content-type'),
  });
  return { status: response.status, ok: response.ok, data };
};

const requestToken = async (args: {
  resolved: Resolved;
  body: Record<string, string>;
}): Promise<TokenResponse> => {
  const { status, ok, data } = await post({
    resolved: args.resolved,
    url: args.resolved.provider.tokenUrl,
    body: args.body,
  });
  // GitHub answers a refused exchange with 200 and an `error` field.
  if (!ok || !data || data.error !== undefined) {
    throw refusal({ status, data });
  }
  const token = args.resolved.parse(data);
  if (!token.accessToken) {
    throw refusal({ status, data, detail: 'no access_token in the answer' });
  }
  return token;
};

const buildAuthUrl = (args: {
  resolved: Resolved;
  options: BuildAuthUrlOptions;
}): string => {
  const { resolved, options } = args;
  const url = new URL(resolved.provider.authorizationUrl);
  for (const [key, value] of Object.entries(options.extraParams ?? {})) {
    url.searchParams.set(key, value);
  }
  url.searchParams.set(resolved.clientIdParam, resolved.provider.clientId);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('redirect_uri', options.redirectUri);
  const scope = options.scope ? resolved.joinScope(options.scope) : '';
  if (scope) url.searchParams.set('scope', scope);
  url.searchParams.set('state', options.state);
  if (options.codeChallenge) {
    url.searchParams.set('code_challenge', options.codeChallenge);
    url.searchParams.set('code_challenge_method', 'S256');
  }
  return url.toString();
};

const revokeToken = async (args: {
  resolved: Resolved;
  options: RevokeTokenOptions;
}): Promise<void> => {
  const { revocationUrl } = args.resolved.provider;
  if (!revocationUrl) {
    throw new TypeError(
      '@ttoss/oauth-client: the provider has no revocationUrl.'
    );
  }
  const { status, ok, data } = await post({
    resolved: args.resolved,
    url: revocationUrl,
    body: {
      token: args.options.token,
      ...(args.options.tokenTypeHint
        ? { token_type_hint: args.options.tokenTypeHint }
        : {}),
    },
  });
  if (!ok) {
    throw refusal({ status, data });
  }
};

/**
 * Create an OAuth client for a generic {@link OAuthProvider}. The returned
 * client is stateless and delegates all persistence to its caller, making it
 * ORM- and storage-agnostic.
 */
export const createOAuthClient = (provider: OAuthProvider): OAuthClient => {
  const resolved = resolveProvider(provider);

  const refreshAccessToken = (refreshToken: string) => {
    return requestToken({
      resolved,
      body: {
        grant_type: resolved.refreshGrantType,
        refresh_token: refreshToken,
      },
    });
  };

  return {
    buildAuthUrl: (options) => {
      return buildAuthUrl({ resolved, options });
    },

    exchangeCode: ({ code, redirectUri, codeVerifier }) => {
      return requestToken({
        resolved,
        body: {
          grant_type: 'authorization_code',
          code,
          ...(redirectUri ? { redirect_uri: redirectUri } : {}),
          ...(codeVerifier ? { code_verifier: codeVerifier } : {}),
        },
      });
    },

    refreshAccessToken,

    requestClientCredentialsToken: (options) => {
      return requestToken({
        resolved,
        body: {
          grant_type: 'client_credentials',
          ...(options?.scope
            ? { scope: resolved.joinScope(options.scope) }
            : {}),
        },
      });
    },

    revokeToken: (options) => {
      return revokeToken({ resolved, options });
    },

    getValidToken: async (record, options) => {
      const refreshWindowMs =
        options.refreshWindowMs ?? DEFAULT_REFRESH_WINDOW_MS;
      const msUntilExpiry = record.accessTokenExpiresAt.getTime() - Date.now();

      if (msUntilExpiry > refreshWindowMs) {
        return record.accessToken;
      }

      const updated = await refreshAccessToken(record.refreshToken);
      await options.onRefresh(updated);
      return updated.accessToken;
    },
  };
};
