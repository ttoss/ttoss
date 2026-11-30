import { Stream } from 'node:stream';

import Koa from 'koa';

const ignore = () => {};

/**
 * Koa destroys a stream body when the client leaves but listens for its
 * `error` only once it pipes it; a stream that errors on destroy (an undici
 * response body) in between would crash the process. Every Koa response
 * shares the patched prototype. `App` is the call's result so a bundler
 * honouring `sideEffects: false` keeps the patch.
 */
const guardStreamBodies = (koa: typeof Koa): typeof Koa => {
  const koaResponse: object = Object.getPrototypeOf(new koa().response);
  const body = Object.getOwnPropertyDescriptor(koaResponse, 'body');
  Object.defineProperty(koaResponse, 'body', {
    ...body,
    set(value: unknown) {
      if (value instanceof Stream) value.on('error', ignore);
      body?.set?.call(this, value);
    },
  });
  return koa;
};

export const App = guardStreamBodies(Koa);
export type App = Koa;
