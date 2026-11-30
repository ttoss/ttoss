import { Stream } from 'node:stream';

import Koa from 'koa';

const ignore = () => {};

/**
 * Koa destroys a stream body when the client leaves but listens for its
 * `error` only once it pipes it; a stream that errors on destroy (an undici
 * response body) in between would crash the process.
 */
class GuardedApp extends Koa {
  constructor(...args: ConstructorParameters<typeof Koa>) {
    super(...args);
    const koaResponse: object = Object.getPrototypeOf(this.response);
    Object.defineProperty(this.response, 'body', {
      configurable: true,
      enumerable: true,
      get() {
        return Reflect.get(koaResponse, 'body', this);
      },
      set(value: unknown) {
        if (value instanceof Stream) value.on('error', ignore);
        Reflect.set(koaResponse, 'body', value, this);
      },
    });
  }
}

/**
 * Typed as `koa` itself: `@types/koa` is not a dependency, so a consumer
 * resolves `koa` untyped, where a subclass declaration loses Koa's members.
 */
export const App: typeof Koa = GuardedApp;
export type App = Koa;
