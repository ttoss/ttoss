import { AsyncLocalStorage } from 'node:async_hooks';

/**
 * The part of `fetch` that `apiCall` uses, so the global `fetch` and a guarded
 * one such as `@ttoss/egress`'s `egressFetch` both fit without a cast.
 */
export type ApiFetch = (
  input: string,
  init: { method: string; headers: Record<string, string>; body?: string }
) => Promise<{
  ok: boolean;
  status: number;
  statusText: string;
  headers: { get: (name: string) => string | null };
  json: () => Promise<unknown>;
  text: () => Promise<string>;
}>;

export interface RequestContext {
  apiBaseUrl?: string;
  apiHeaders: Record<string, string>;
  fetch?: ApiFetch;
  identity?: unknown;
  /** The MCP request's `Accept-Language` header, when the client sent one. */
  acceptLanguage?: string;
}

export const requestContextStore = new AsyncLocalStorage<RequestContext>();

/**
 * Returns the verified JWT payload for the current MCP request.
 * Only available inside a tool handler when `auth` is configured on the router.
 *
 * Accepts an optional type parameter to avoid casting at call sites:
 * `getIdentity<{ sub: string; email: string }>()` returns `T | undefined`.
 * Omitting the type parameter keeps the return type as `unknown | undefined`.
 */
export const getIdentity = <T = unknown>(): T | undefined => {
  return requestContextStore.getStore()?.identity as T | undefined;
};

/**
 * Returns the headers `getApiHeaders` produced for the current MCP request —
 * the same headers `apiCall` injects. Use it inside a tool handler that runs
 * its own HTTP client instead of `apiCall`, so caller credentials still reach
 * the upstream API.
 *
 * Returns `{}` outside a request, or when `getApiHeaders` is not configured.
 */
export const getApiHeaders = (): Record<string, string> => {
  return { ...(requestContextStore.getStore()?.apiHeaders ?? {}) };
};

/**
 * The `Accept-Language` header of the current MCP request, or `undefined`
 * outside a request or when the client sent none. The default locale source
 * for `createToolGate`'s `i18n` option.
 */
export const getRequestLocale = (): string | undefined => {
  return requestContextStore.getStore()?.acceptLanguage;
};
