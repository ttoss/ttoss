import { connect } from 'node:net';
import { Readable } from 'node:stream';

import { App } from 'src/index';

/** Errors on destroy, as an undici response body does before it ends. */
class AbortingBody extends Readable {
  unhandledErrors = 0;

  constructor() {
    super({ read: () => {} });
  }

  override _destroy(
    _error: Error | null,
    callback: (error?: Error | null) => void
  ) {
    setImmediate(callback, new Error('Request aborted'));
  }

  override emit(event: string | symbol, ...args: unknown[]): boolean {
    if (event === 'error' && this.listenerCount('error') === 0) {
      this.unhandledErrors += 1;
      return false;
    }
    return super.emit(event, ...args);
  }
}

test('a stream body set after the client left has its error handled', async () => {
  const body = new AbortingBody();
  const closed = new Promise((resolve) => {
    body.once('close', resolve);
  });
  const app = new App();
  app.silent = true;
  app.use(async (ctx) => {
    await new Promise((resolve) => {
      ctx.req.once('close', resolve);
    });
    ctx.body = body;
  });
  const server = app.listen(0);
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('no port');

  const socket = connect(address.port, '127.0.0.1', () => {
    socket.end('GET / HTTP/1.1\r\nHost: x\r\n\r\n');
    setTimeout(() => {
      return socket.destroy();
    }, 20);
  });
  await closed;
  server.close();

  expect(body.unhandledErrors).toBe(0);
});
