import dns, { type LookupAddress } from 'node:dns';

import {
  createEgressAgent,
  createEgressLookup,
  EgressBlockedError,
  parseEgressAllowlist,
} from 'src/index';
import { fetch } from 'undici';

import { answerDns, closeServer, startServer } from './helpers';

type LookupResult = {
  error: NodeJS.ErrnoException | null;
  address: string | LookupAddress[];
  family?: number;
};

const runLookup = (args: {
  lookup: ReturnType<typeof createEgressLookup>;
  hostname: string;
  all: boolean;
}): Promise<LookupResult> => {
  return new Promise((resolve) => {
    args.lookup(args.hostname, { all: args.all }, (error, address, family) => {
      resolve({ error, address, family });
    });
  });
};

afterEach(() => {
  jest.restoreAllMocks();
});

describe('createEgressLookup', () => {
  test('answers a public address as dns.lookup would', async () => {
    answerDns({ checked: '8.8.8.8', connected: '8.8.8.8' });
    const lookup = createEgressLookup({});
    await expect(
      runLookup({ lookup, hostname: 'public.example', all: false })
    ).resolves.toEqual({ error: null, address: '8.8.8.8', family: 4 });
    await expect(
      runLookup({ lookup, hostname: 'public.example', all: true })
    ).resolves.toEqual({
      error: null,
      address: [{ address: '8.8.8.8', family: 4 }],
      family: undefined,
    });
  });

  test('refuses a private address with an EgressBlockedError', async () => {
    answerDns({ checked: '10.0.0.1', connected: '10.0.0.1' });
    const result = await runLookup({
      lookup: createEgressLookup({}),
      hostname: 'private.example',
      all: false,
    });
    expect(result.error).toBeInstanceOf(EgressBlockedError);
    expect(result.error).toMatchObject({
      reason: 'non_public_address',
      host: 'private.example',
      address: '10.0.0.1',
    });
  });

  test('allows a private address a CIDR entry covers', async () => {
    answerDns({ checked: '10.0.0.1', connected: '10.0.0.1' });
    const result = await runLookup({
      lookup: createEgressLookup({
        allowlist: parseEgressAllowlist('10.0.0.0/8'),
      }),
      hostname: 'private.example',
      all: false,
    });
    expect(result.error).toBeNull();
  });

  test('allows a host a port-less entry names, whatever it resolves to', async () => {
    answerDns({ checked: '10.0.0.1', connected: '10.0.0.1' });
    const result = await runLookup({
      lookup: createEgressLookup({
        allowlist: parseEgressAllowlist('svc.example'),
      }),
      hostname: 'svc.example',
      all: false,
    });
    expect(result.error).toBeNull();
  });

  test('does not widen a host:port entry to every port at connect', async () => {
    answerDns({ checked: '10.0.0.1', connected: '10.0.0.1' });
    const result = await runLookup({
      lookup: createEgressLookup({
        allowlist: parseEgressAllowlist('svc.example:8080'),
      }),
      hostname: 'svc.example',
      all: false,
    });
    expect(result.error).toBeInstanceOf(EgressBlockedError);
  });

  test('refuses a local name before resolving it', async () => {
    answerDns({ checked: '8.8.8.8', connected: '8.8.8.8' });
    const result = await runLookup({
      lookup: createEgressLookup({}),
      hostname: 'metadata.google.internal',
      all: false,
    });
    expect(result.error).toMatchObject({
      reason: 'non_public_address',
      host: 'metadata.google.internal',
    });
  });

  test('refuses a name that resolves to an empty list', async () => {
    jest.spyOn(dns, 'lookup').mockImplementation(((
      _hostname: string,
      _options: dns.LookupOptions,
      callback: (error: null, addresses: dns.LookupAddress[]) => void
    ) => {
      callback(null, []);
    }) as unknown as typeof dns.lookup);
    const result = await runLookup({
      lookup: createEgressLookup(),
      hostname: 'empty.example',
      all: false,
    });
    expect(result.error).toMatchObject({ reason: 'unresolved' });
  });

  test('refuses a name that resolves to nothing', async () => {
    const result = await runLookup({
      lookup: createEgressLookup({}),
      hostname: 'this-host-does-not-exist.invalid',
      all: false,
    });
    expect(result.error).not.toBeNull();
    expect(result.error).not.toBeInstanceOf(EgressBlockedError);
  });
});

describe('createEgressAgent', () => {
  test('refuses at connect a name that resolves to loopback', async () => {
    let reached = false;
    const { server, port } = await startServer((_req, res) => {
      reached = true;
      res.end('internal');
    });
    answerDns({ checked: '127.0.0.1', connected: '127.0.0.1' });
    try {
      const failure = await fetch(`http://rebind.example:${port}/`, {
        dispatcher: createEgressAgent(),
      }).catch((error: { cause?: unknown }) => {
        return error.cause;
      });
      expect(failure).toBeInstanceOf(EgressBlockedError);
      expect(reached).toBe(false);
    } finally {
      await closeServer(server);
    }
  });

  test('connects when the allowlist covers the address', async () => {
    const { server, port } = await startServer((_req, res) => {
      res.end('internal');
    });
    answerDns({ checked: '127.0.0.1', connected: '127.0.0.1' });
    try {
      const response = await fetch(`http://svc.example:${port}/`, {
        dispatcher: createEgressAgent({
          allowlist: parseEgressAllowlist('127.0.0.0/8'),
        }),
      });
      await expect(response.text()).resolves.toBe('internal');
    } finally {
      await closeServer(server);
    }
  });
});
