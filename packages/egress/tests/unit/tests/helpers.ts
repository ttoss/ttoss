import dns from 'node:dns';
import dnsPromises from 'node:dns/promises';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';

import { EgressBlockedError } from 'src/index';

/**
 * Starts an HTTP server on loopback. Every destination here is one the guard
 * blocks by default, so the allowlist is what the assertions exercise.
 */
export const startServer = async (
  handler: Parameters<typeof createServer>[1]
): Promise<{ server: Server; port: number; origin: string }> => {
  const server = createServer(handler);
  await new Promise<void>((resolve) => {
    return server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address() as AddressInfo;
  return { server, port, origin: `http://127.0.0.1:${port}` };
};

export const closeServer = (server: Server): Promise<void> => {
  server.closeAllConnections();
  return new Promise<void>((resolve) => {
    server.close(() => {
      return resolve();
    });
  });
};

const family = (address: string): number => {
  return address.includes(':') ? 6 : 4;
};

/**
 * DNS is the one thing mocked: `checked` answers the pre-request check,
 * `connected` every lookup at connect — a rebinding resolver.
 */
export const answerDns = (args: {
  checked: string;
  connected: string;
}): void => {
  const checked = async (): Promise<dns.LookupAddress[]> => {
    return [{ address: args.checked, family: family(args.checked) }];
  };
  const connected = (
    _hostname: string,
    options: dns.LookupOptions,
    callback: (
      error: NodeJS.ErrnoException | null,
      address: string | dns.LookupAddress[],
      family?: number
    ) => void
  ): void => {
    const address = args.connected;
    if (options.all) {
      callback(null, [{ address, family: family(address) }]);
      return;
    }
    callback(null, address, family(address));
  };
  jest
    .spyOn(dnsPromises, 'lookup')
    .mockImplementation(checked as unknown as typeof dnsPromises.lookup);
  jest
    .spyOn(dns, 'lookup')
    .mockImplementation(connected as unknown as typeof dns.lookup);
};

/** The `EgressBlockedError` a call rejects with; anything else fails the test. */
export const refusal = async (
  call: Promise<unknown>
): Promise<EgressBlockedError> => {
  const error: unknown = await call.then(
    () => {
      throw new Error('expected a refusal');
    },
    (error_: unknown) => {
      return error_;
    }
  );
  if (!(error instanceof EgressBlockedError)) throw error;
  return error;
};
