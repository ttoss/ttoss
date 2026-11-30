import { Stream } from 'node:stream';

import Koa from 'koa';

const ignore = () => {};

/**
 * Koa destroys a stream body when the client leaves but listens for its
 * `error` only once it pipes it; a stream that errors on destroy (an undici
 * response body) in between would crash the process. Every Koa response
 * shares this prototype, so the setter is wrapped once.
 */
const koaResponse: object = Object.getPrototypeOf(new Koa().response);
const body = Object.getOwnPropertyDescriptor(koaResponse, 'body');
Object.defineProperty(koaResponse, 'body', {
  ...body,
  set(value: unknown) {
    if (value instanceof Stream) value.on('error', ignore);
    body?.set?.call(this, value);
  },
});

export { Koa as App };
