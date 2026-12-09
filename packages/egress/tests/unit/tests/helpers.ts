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

const answer = (address: string | null): dns.LookupAddress[] => {
  return address === null ? [] : [{ address, family: family(address) }];
};

/**
 * DNS is the one thing mocked: `checked` answers the pre-request check,
 * `connected` every lookup at connect — a rebinding resolver. `null` answers
 * no address.
 */
export const answerDns = (args: {
  checked: string | null;
  connected: string | null;
}): void => {
  const checked = async (): Promise<dns.LookupAddress[]> => {
    return answer(args.checked);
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
    const addresses = answer(args.connected);
    if (options.all) {
      callback(null, addresses);
      return;
    }
    const [first] = addresses;
    callback(null, first?.address ?? '', first?.family);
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
