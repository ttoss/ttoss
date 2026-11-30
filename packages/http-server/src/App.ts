import { Stream } from 'node:stream';

import Koa from 'koa';

const ignore = () => {};

/**
 * Koa destroys a stream body when the client leaves but listens for its
 * `error` only once it pipes it; a stream that errors on destroy (an undici
 * response body) in between would crash the process.
 */
export class App<
  StateT = Koa.DefaultState,
  ContextT = Koa.DefaultContext,
> extends Koa<StateT, ContextT> {
  constructor(
    options?: ConstructorParameters<typeof Koa<StateT, ContextT>>[0]
  ) {
    super(options);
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
