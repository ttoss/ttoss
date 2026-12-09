import {
  type Dispatcher,
  fetch as undiciFetch,
  Headers,
  type RequestInit,
  type Response,
} from 'undici';

import { type EgressAllowlist, EMPTY_ALLOWLIST } from './allowlist';
import {
  checkDestination,
  DEFAULT_NOUN,
  type EgressUnresolved,
} from './assertEgressAllowed';
import {
  EgressBlockedError,
  type EgressRedaction,
  redactEgressError,
} from './errors';
import { createEgressAgent } from './lookup';

export const DEFAULT_MAX_REDIRECTS = 5;

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

/**
 * Credential headers dropped on a redirect to another origin, the classic way
 * a guard leaks the secret it protects. A caller's own credential headers go
 * in `credentialHeaders`.
 */
const CREDENTIAL_HEADERS = [
  'authorization',
  'cookie',
  'proxy-authorization',
  'x-amz-security-token',
];

/**
 * The agent `egressFetch` dials through. It is global `fetch`'s
 * `RequestInit['dispatcher']` where `@types/node` bundles undici-types 8.
 */
export type EgressDispatcher = Dispatcher;

/** A `fetch` the request runs on, called with the egress agent as `dispatcher`. */
export type EgressTransport = (
  input: string,
  init: RequestInit
) => Promise<Response>;

export type EgressFetchOptions = {
  allowlist?: EgressAllowlist;
  /** Redirects followed before giving up; default 5. */
  maxRedirects?: number;
  /** Values kept out of a refusal's message, `url` and `host`. */
  redact?: readonly EgressRedaction[];
  /** What messages call the destination, e.g. `Webhook URL`. */
  noun?: string;
  /** Called before each hop goes on the wire, once its check passed. */
  onRequest?: () => void;
  /** The caller's own credential headers, dropped on a cross-origin redirect. */
  credentialHeaders?: readonly string[];
  /** Headers dropped on every redirect, to any origin. */
  strippedOnEveryRedirect?: readonly string[];
  /**
   * A host resolving to no address before the request: `refuse` (default),
   * or `connect` to send it through the egress agent, whose lookup refuses
   * it unless it resolves to allowed addresses by then.
   */
  unresolved?: EgressUnresolved;
  /**
   * The `fetch` each hop runs on; default undici's. A global `fetch` must
   * come from a Node whose bundled undici accepts this package's `Agent`.
   */
  fetch?: EgressTransport;
};

export type EgressFetch = (
  input: string | URL,
  init?: RequestInit
) => Promise<Response>;

type Hop = { method: string; body: RequestInit['body']; headers: Headers };

const nextHop = (args: {
  status: number;
  from: URL;
  to: URL;
  hop: Hop;
  options: EgressFetchOptions;
}): Hop => {
  const headers = new Headers(args.hop.headers);
  for (const header of args.options.strippedOnEveryRedirect ?? []) {
    headers.delete(header);
  }
  if (args.from.origin !== args.to.origin) {
    for (const header of CREDENTIAL_HEADERS) headers.delete(header);
    for (const header of args.options.credentialHeaders ?? []) {
      headers.delete(header);
    }
  }
  // 307/308 keep the method and body; 301/302/303 become a GET, as every
  // HTTP client does.
  if (args.status === 307 || args.status === 308) {
    return { ...args.hop, headers };
  }
  headers.delete('content-type');
  headers.delete('content-length');
  return { method: 'GET', body: undefined, headers };
};

const redirectTarget = (args: {
  location: string;
  from: string;
  noun: string;
}): URL => {
  try {
    return new URL(args.location, args.from);
  } catch {
    throw new EgressBlockedError({
      reason: 'redirect',
      message: `${args.noun} redirected to an invalid Location "${args.location}".`,
      url: args.from,
    });
  }
};

const findRefusal = (error: unknown): EgressBlockedError | undefined => {
  let current: unknown = error;
  while (current instanceof Error) {
    if (current instanceof EgressBlockedError) return current;
    current = current.cause;
  }
  return undefined;
};

/** A transport failure carrying a connect-time refusal, as that refusal. */
const refusedAtConnect = (args: {
  error: unknown;
  noun: string;
  url: string;
}): unknown => {
  const refusal = findRefusal(args.error);
  if (!refusal) return args.error;
  return new EgressBlockedError({
    reason: refusal.reason,
    message: `${args.noun} ${refusal.message}`,
    host: refusal.host,
    url: args.url,
    address: refusal.address,
  });
};

/**
 * A `fetch` that checks the URL and every redirect hop, and checks the
 * dialled address again at connect. Redirects are followed here, since
 * undici's own following would reach a `Location` unchecked; with
 * `redirect: 'manual'` the 3xx is returned unfollowed.
 */
export const egressFetch = (options: EgressFetchOptions = {}): EgressFetch => {
  const allowlist = options.allowlist ?? EMPTY_ALLOWLIST;
  const noun = options.noun ?? DEFAULT_NOUN;
  const maxRedirects = options.maxRedirects ?? DEFAULT_MAX_REDIRECTS;
  const transport = options.fetch ?? undiciFetch;
  let agent: EgressDispatcher | undefined;

  const send = async (args: {
    url: string;
    init: RequestInit;
  }): Promise<Response> => {
    const pin = await checkDestination({
      url: args.url,
      allowlist,
      noun,
      unresolved: options.unresolved ?? 'refuse',
    });
    options.onRequest?.();
    if (!pin) return transport(args.url, args.init);
    agent ??= createEgressAgent({ allowlist });
    try {
      return await transport(args.url, { ...args.init, dispatcher: agent });
    } catch (error) {
      throw refusedAtConnect({ error, noun, url: args.url });
    }
  };

  const follow = async (args: {
    url: string;
    init: RequestInit;
  }): Promise<Response> => {
    const { url, init } = args;
    let currentUrl = url;
    let hop: Hop = {
      method: init.method ?? 'GET',
      body: init.body,
      headers: new Headers(init.headers),
    };
    for (let count = 0; count <= maxRedirects; count += 1) {
      const response = await send({
        url: currentUrl,
        init: { ...init, ...hop, redirect: 'manual' },
      });
      const location = response.headers.get('location');
      if (
        init.redirect === 'manual' ||
        location === null ||
        !REDIRECT_STATUSES.has(response.status)
      ) {
        return response;
      }
      const target = redirectTarget({ location, from: currentUrl, noun });
      hop = nextHop({
        status: response.status,
        from: new URL(currentUrl),
        to: target,
        hop,
        options,
      });
      currentUrl = target.toString();
    }
    throw new EgressBlockedError({
      reason: 'too_many_redirects',
      message: `${noun} exceeded ${maxRedirects} redirects.`,
      url,
    });
  };

  return async (input, init = {}) => {
    try {
      return await follow({ url: input.toString(), init });
    } catch (error) {
      throw redactEgressError({ error, redact: options.redact });
    }
  };
};
