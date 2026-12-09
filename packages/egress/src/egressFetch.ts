import { fetch, Headers, type RequestInit, type Response } from 'undici';

import { type EgressAllowlist, EMPTY_ALLOWLIST } from './allowlist';
import { checkDestination, DEFAULT_NOUN } from './assertEgressAllowed';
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

const findRefusal = (error: unknown): EgressBlockedError | undefined => {
  let current: unknown = error;
  while (current instanceof Error) {
    if (current instanceof EgressBlockedError) return current;
    current = current.cause;
  }
  return undefined;
};

/**
 * A `fetch` (undici's) that checks the URL and every redirect hop, and checks
 * the dialled address again at connect. Redirects are followed manually:
 * `redirect: 'follow'` would reach a `Location` unchecked.
 */
export const egressFetch = (options: EgressFetchOptions = {}): EgressFetch => {
  const allowlist = options.allowlist ?? EMPTY_ALLOWLIST;
  const noun = options.noun ?? DEFAULT_NOUN;
  const maxRedirects = options.maxRedirects ?? DEFAULT_MAX_REDIRECTS;
  let agent: ReturnType<typeof createEgressAgent> | undefined;

  const send = async (args: {
    url: string;
    init: RequestInit;
  }): Promise<Response> => {
    const pin = await checkDestination({ url: args.url, allowlist, noun });
    options.onRequest?.();
    if (!pin) return fetch(args.url, args.init);
    agent ??= createEgressAgent({ allowlist });
    try {
      return await fetch(args.url, { ...args.init, dispatcher: agent });
    } catch (error) {
      const refusal = findRefusal(error);
      if (!refusal) throw error;
      throw new EgressBlockedError({
        reason: refusal.reason,
        message: `${noun} ${refusal.message}`,
        host: refusal.host,
        url: args.url,
        address: refusal.address,
      });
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
      if (location === null || !REDIRECT_STATUSES.has(response.status)) {
        return response;
      }
      let target: URL;
      try {
        target = new URL(location, currentUrl);
      } catch {
        throw new EgressBlockedError({
          reason: 'redirect',
          message: `${noun} redirected to an invalid Location "${location}".`,
          url: currentUrl,
        });
      }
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
