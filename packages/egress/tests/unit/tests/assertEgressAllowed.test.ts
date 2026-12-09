import {
  assertEgressAllowed,
  EgressBlockedError,
  parseEgressAllowlist,
} from 'src/index';

import { answerDns } from './helpers';

const none = parseEgressAllowlist(undefined);

const refusal = async (call: Promise<unknown>): Promise<EgressBlockedError> => {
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

afterEach(() => {
  jest.restoreAllMocks();
});

describe('assertEgressAllowed', () => {
  test('allows a public IP literal without a DNS lookup', async () => {
    const lookup = jest.fn();
    await expect(
      assertEgressAllowed({ url: 'http://8.8.8.8/health', lookup })
    ).resolves.toBeUndefined();
    expect(lookup).not.toHaveBeenCalled();
  });

  test('allows a public IPv6 literal', async () => {
    await expect(
      assertEgressAllowed({ url: 'https://[2606:4700::1111]/x' })
    ).resolves.toBeUndefined();
  });

  test('blocks a loopback IP literal by default', async () => {
    const error = await refusal(
      assertEgressAllowed({ url: 'http://127.0.0.1:8080/x', allowlist: none })
    );
    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('EgressBlockedError');
    expect(error.reason).toBe('non_public_address');
    expect(error.host).toBe('127.0.0.1');
    expect(error.address).toBe('127.0.0.1');
    expect(error.url).toBe('http://127.0.0.1:8080/x');
  });

  test('blocks a bracketed IPv4-mapped loopback literal', async () => {
    const error = await refusal(
      assertEgressAllowed({ url: 'http://[::ffff:127.0.0.1]/x' })
    );
    expect(error.reason).toBe('non_public_address');
    expect(error.host).toBe('::ffff:7f00:1');
  });

  test('blocks a NAT64 literal embedding a private IPv4', async () => {
    const error = await refusal(
      assertEgressAllowed({ url: 'http://[64:ff9b::a9fe:a9fe]/latest' })
    );
    expect(error.reason).toBe('non_public_address');
  });

  test('allows a NAT64 literal embedding a public IPv4', async () => {
    await expect(
      assertEgressAllowed({ url: 'http://[64:ff9b::808:808]/' })
    ).resolves.toBeUndefined();
  });

  test.each([
    'http://localhost:8080/x',
    'http://api.localhost/x',
    'http://printer.local/x',
    'http://metadata.google.internal/computeMetadata/v1/',
    'http://LOCALHOST/x',
  ])('blocks the local name in %s without resolving it', async (url) => {
    const lookup = jest.fn();
    const error = await refusal(assertEgressAllowed({ url, lookup }));
    expect(error.reason).toBe('non_public_address');
    expect(lookup).not.toHaveBeenCalled();
  });

  test('allows a loopback hostname listed by name', async () => {
    await expect(
      assertEgressAllowed({
        url: 'http://localhost:8080/x',
        allowlist: parseEgressAllowlist('localhost'),
      })
    ).resolves.toBeUndefined();
  });

  test('honours the port when the allowlist entry carries one', async () => {
    const allowlist = parseEgressAllowlist('127.0.0.1:8080');
    await expect(
      assertEgressAllowed({ url: 'http://127.0.0.1:8080/x', allowlist })
    ).resolves.toBeUndefined();
    await expect(
      assertEgressAllowed({ url: 'http://127.0.0.1:9090/x', allowlist })
    ).rejects.toBeInstanceOf(EgressBlockedError);
  });

  test('allows one host on each of the ports listed for it', async () => {
    const allowlist = parseEgressAllowlist('127.0.0.1:8787,127.0.0.1:8788');
    await expect(
      assertEgressAllowed({ url: 'http://127.0.0.1:8787/webhook', allowlist })
    ).resolves.toBeUndefined();
    await expect(
      assertEgressAllowed({ url: 'http://127.0.0.1:8788/echo', allowlist })
    ).resolves.toBeUndefined();
    await expect(
      assertEgressAllowed({ url: 'http://127.0.0.1:8789/x', allowlist })
    ).rejects.toBeInstanceOf(EgressBlockedError);
  });

  test('applies the implicit scheme port against a listed port', async () => {
    const allowlist = parseEgressAllowlist('127.0.0.1:80');
    await expect(
      assertEgressAllowed({ url: 'http://127.0.0.1/x', allowlist })
    ).resolves.toBeUndefined();
    await expect(
      assertEgressAllowed({ url: 'https://127.0.0.1/x', allowlist })
    ).rejects.toBeInstanceOf(EgressBlockedError);
  });

  test('allows a bracketed IPv6 host listed with its port', async () => {
    const allowlist = parseEgressAllowlist('[::1]:8080');
    await expect(
      assertEgressAllowed({ url: 'http://[::1]:8080/x', allowlist })
    ).resolves.toBeUndefined();
  });

  test('allows an internal literal inside a listed CIDR', async () => {
    await expect(
      assertEgressAllowed({
        url: 'http://10.42.0.7/x',
        allowlist: parseEgressAllowlist('10.42.0.0/16'),
      })
    ).resolves.toBeUndefined();
  });

  test('matches a wildcard entry on the suffix, not as a substring', async () => {
    const allowlist = parseEgressAllowlist('*.localhost.test,*.localhost');
    await expect(
      assertEgressAllowed({ url: 'http://api.localhost/x', allowlist })
    ).resolves.toBeUndefined();
    const lookup = jest.fn().mockResolvedValue([]);
    await expect(
      assertEgressAllowed({ url: 'http://evil-localhost/x', allowlist, lookup })
    ).rejects.toBeInstanceOf(EgressBlockedError);
  });

  test('blocks a non-http scheme outright', async () => {
    const error = await refusal(
      assertEgressAllowed({ url: 'file:///etc/passwd', allowlist: none })
    );
    expect(error.reason).toBe('scheme');
  });

  test('blocks a malformed URL', async () => {
    const error = await refusal(
      assertEgressAllowed({ url: 'not a url', allowlist: none })
    );
    expect(error.reason).toBe('invalid_url');
    expect(error.host).toBeUndefined();
  });

  test('blocks a hostname that does not resolve', async () => {
    const error = await refusal(
      assertEgressAllowed({
        url: 'http://this-host-does-not-exist.invalid/x',
        allowlist: none,
      })
    );
    expect(error.reason).toBe('unresolved');
    expect(error.host).toBe('this-host-does-not-exist.invalid');
  });

  test('blocks a hostname that resolves to no address', async () => {
    const error = await refusal(
      assertEgressAllowed({
        url: 'http://empty.example/x',
        lookup: async () => {
          return [];
        },
      })
    );
    expect(error.reason).toBe('unresolved');
  });

  test('blocks a hostname when any address it resolves to is private', async () => {
    const error = await refusal(
      assertEgressAllowed({
        url: 'http://mixed.example/x',
        lookup: async () => {
          return [
            { address: '8.8.8.8', family: 4 },
            { address: '10.0.0.1', family: 4 },
          ];
        },
      })
    );
    expect(error.reason).toBe('non_public_address');
    expect(error.address).toBe('10.0.0.1');
    expect(error.host).toBe('mixed.example');
  });

  test('allows a hostname whose addresses are all public', async () => {
    await expect(
      assertEgressAllowed({
        url: 'https://public.example/x',
        lookup: async () => {
          return [
            { address: '8.8.8.8', family: 4 },
            { address: '2606:4700::1111', family: 6 },
          ];
        },
      })
    ).resolves.toBeUndefined();
  });

  test('resolves through node:dns when no lookup is passed', async () => {
    answerDns({ checked: '10.0.0.1', connected: '10.0.0.1' });
    const error = await refusal(
      assertEgressAllowed({ url: 'http://private.example/x' })
    );
    expect(error.reason).toBe('non_public_address');
  });

  test('allows a hostname whose address a CIDR entry allows', async () => {
    answerDns({ checked: '10.42.0.9', connected: '10.42.0.9' });
    await expect(
      assertEgressAllowed({
        url: 'http://svc.example/x',
        allowlist: parseEgressAllowlist('10.42.0.0/16'),
      })
    ).resolves.toBeUndefined();
  });

  describe('redaction', () => {
    const SECRET = 'Sk-Live-Token9';

    test.each([
      ['an invalid URL', `http://[${SECRET}/x`],
      ['a private literal', `http://127.0.0.1:1/x?key=${SECRET}`],
      ['a local name', `http://${SECRET}.localhost/x`],
    ])('keeps a secret out of %s', async (_label, url) => {
      const error = await refusal(
        assertEgressAllowed({ url, redact: [SECRET] })
      );
      const text = JSON.stringify({
        message: error.message,
        url: error.url,
        host: error.host,
      });
      expect(text.toLowerCase()).not.toContain(SECRET.toLowerCase());
      expect(text).toContain('[REDACTED]');
    });

    test('replaces a secret with its own replacement', async () => {
      const error = await refusal(
        assertEgressAllowed({
          url: `http://127.0.0.1/x?key=${SECRET}`,
          redact: [{ value: SECRET, replacement: '{{secret:sec_1}}' }],
        })
      );
      expect(error.url).toBe('http://127.0.0.1/x?key={{secret:sec_1}}');
    });

    test('redacts the percent-encoded form of a secret', async () => {
      const secret = 'a b/c';
      const error = await refusal(
        assertEgressAllowed({
          url: `http://127.0.0.1/${encodeURIComponent(secret)}`,
          redact: [secret],
        })
      );
      expect(error.url).toBe('http://127.0.0.1/[REDACTED]');
    });

    test('ignores an empty secret', async () => {
      const error = await refusal(
        assertEgressAllowed({ url: 'http://127.0.0.1/x', redact: [''] })
      );
      expect(error.url).toBe('http://127.0.0.1/x');
    });
  });
});
