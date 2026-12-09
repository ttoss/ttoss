import {
  EgressBlockedError,
  egressFetch,
  parseEgressAllowlist,
} from 'src/index';

import { answerDns, closeServer, startServer } from './helpers';

const none = parseEgressAllowlist(undefined);
const loopback = parseEgressAllowlist('127.0.0.1');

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

describe('egressFetch', () => {
  test('blocks a loopback target that is not allowlisted', async () => {
    let reached = false;
    const { server, origin } = await startServer((_req, res) => {
      reached = true;
      res.end('reached');
    });
    try {
      const error = await refusal(egressFetch({ allowlist: none })(origin));
      expect(error.reason).toBe('non_public_address');
      expect(reached).toBe(false);
    } finally {
      await closeServer(server);
    }
  });

  test('allows only the public internet with no options', async () => {
    const error = await refusal(egressFetch()('http://10.0.0.1/'));
    expect(error.reason).toBe('non_public_address');
  });

  test('reaches an allowlisted loopback target', async () => {
    const { server, origin, port } = await startServer((_req, res) => {
      res.end('reached');
    });
    try {
      const response = await egressFetch({
        allowlist: parseEgressAllowlist(`127.0.0.1:${port}`),
      })(origin);
      await expect(response.text()).resolves.toBe('reached');
    } finally {
      await closeServer(server);
    }
  });

  test('accepts a URL object', async () => {
    const { server, origin } = await startServer((_req, res) => {
      res.end('url');
    });
    try {
      const response = await egressFetch({ allowlist: loopback })(
        new URL(origin)
      );
      await expect(response.text()).resolves.toBe('url');
    } finally {
      await closeServer(server);
    }
  });

  test('blocks a redirect that leaves the allowlist', async () => {
    let reached = false;
    const target = await startServer((_req, res) => {
      reached = true;
      res.end('SECRET');
    });
    const redirector = await startServer((_req, res) => {
      res.writeHead(302, { Location: target.origin });
      res.end();
    });
    try {
      const error = await refusal(
        egressFetch({
          allowlist: parseEgressAllowlist(`127.0.0.1:${redirector.port}`),
        })(redirector.origin)
      );
      expect(error.reason).toBe('non_public_address');
      expect(reached).toBe(false);
    } finally {
      await closeServer(redirector.server);
      await closeServer(target.server);
    }
  });

  test('blocks a redirect to a local name', async () => {
    const { server, origin } = await startServer((_req, res) => {
      res.writeHead(302, { Location: 'http://metadata.google.internal/' });
      res.end();
    });
    try {
      const error = await refusal(egressFetch({ allowlist: loopback })(origin));
      expect(error.reason).toBe('non_public_address');
      expect(error.host).toBe('metadata.google.internal');
    } finally {
      await closeServer(server);
    }
  });

  test('follows a redirect that stays inside the allowlist', async () => {
    const target = await startServer((_req, res) => {
      res.end('final');
    });
    const redirector = await startServer((_req, res) => {
      res.writeHead(302, { Location: `${target.origin}/next` });
      res.end();
    });
    try {
      const response = await egressFetch({ allowlist: loopback })(
        redirector.origin,
        { method: 'POST', body: 'payload' }
      );
      await expect(response.text()).resolves.toBe('final');
    } finally {
      await closeServer(redirector.server);
      await closeServer(target.server);
    }
  });

  test('follows a relative Location header', async () => {
    const { server, origin } = await startServer((req, res) => {
      if (req.url === '/start') {
        res.writeHead(302, { Location: '/done' });
        res.end();
        return;
      }
      res.end('relative-ok');
    });
    try {
      const response = await egressFetch({ allowlist: loopback })(
        `${origin}/start`
      );
      await expect(response.text()).resolves.toBe('relative-ok');
    } finally {
      await closeServer(server);
    }
  });

  test('drops credential headers when a redirect changes origin', async () => {
    let received: Record<string, string | string[] | undefined> = {};
    const target = await startServer((req, res) => {
      received = req.headers;
      res.end('done');
    });
    const redirector = await startServer((_req, res) => {
      res.writeHead(302, { Location: target.origin });
      res.end();
    });
    try {
      await egressFetch({
        allowlist: loopback,
        credentialHeaders: ['x-api-key'],
      })(redirector.origin, {
        headers: {
          Authorization: 'Bearer super-secret',
          Cookie: 'session=1',
          'X-Api-Key': 'key',
          'X-Trace': 'kept',
        },
      });
      expect(received.authorization).toBeUndefined();
      expect(received.cookie).toBeUndefined();
      expect(received['x-api-key']).toBeUndefined();
      expect(received['x-trace']).toBe('kept');
    } finally {
      await closeServer(redirector.server);
      await closeServer(target.server);
    }
  });

  test('keeps the Authorization header on a same-origin redirect', async () => {
    let receivedAuth: string | undefined;
    const { server, origin } = await startServer((req, res) => {
      if (req.url === '/start') {
        res.writeHead(302, { Location: '/done' });
        res.end();
        return;
      }
      receivedAuth = req.headers.authorization;
      res.end('done');
    });
    try {
      await egressFetch({ allowlist: loopback })(`${origin}/start`, {
        headers: { Authorization: 'Bearer keep-me' },
      });
      expect(receivedAuth).toBe('Bearer keep-me');
    } finally {
      await closeServer(server);
    }
  });

  test('drops the headers stripped on every redirect, whatever the origin', async () => {
    let received: string | undefined = 'unset';
    const { server, origin } = await startServer((req, res) => {
      if (req.url === '/start') {
        res.writeHead(302, { Location: '/done' });
        res.end();
        return;
      }
      received = req.headers['x-signature'] as string | undefined;
      res.end('done');
    });
    try {
      await egressFetch({
        allowlist: loopback,
        strippedOnEveryRedirect: ['x-signature'],
      })(`${origin}/start`, { headers: { 'X-Signature': 'sig' } });
      expect(received).toBeUndefined();
    } finally {
      await closeServer(server);
    }
  });

  test('turns a 303 into a GET and drops the body', async () => {
    let seen: { method?: string; type?: string } = {};
    const { server, origin } = await startServer((req, res) => {
      if (req.url === '/start') {
        res.writeHead(303, { Location: '/done' });
        res.end();
        return;
      }
      seen = { method: req.method, type: req.headers['content-type'] };
      res.end('done');
    });
    try {
      await egressFetch({ allowlist: loopback })(`${origin}/start`, {
        method: 'POST',
        body: 'payload',
        headers: { 'Content-Type': 'text/plain' },
      });
      expect(seen).toEqual({ method: 'GET', type: undefined });
    } finally {
      await closeServer(server);
    }
  });

  test.each([307, 308])(
    'preserves the method and body across a %i',
    async (status) => {
      let seen: { method?: string; body?: string } = {};
      const { server, origin } = await startServer((req, res) => {
        if (req.url === '/start') {
          res.writeHead(status, { Location: '/done' });
          res.end();
          return;
        }
        let body = '';
        req.on('data', (chunk) => {
          body += String(chunk);
        });
        req.on('end', () => {
          seen = { method: req.method, body };
          res.end('done');
        });
      });
      try {
        await egressFetch({ allowlist: loopback })(`${origin}/start`, {
          method: 'POST',
          body: 'payload',
        });
        expect(seen).toEqual({ method: 'POST', body: 'payload' });
      } finally {
        await closeServer(server);
      }
    }
  );

  test('blocks a redirect to an unparseable Location', async () => {
    const { server, origin } = await startServer((_req, res) => {
      res.writeHead(302, { Location: 'http://[not a host]/x' });
      res.end();
    });
    try {
      const error = await refusal(egressFetch({ allowlist: loopback })(origin));
      expect(error.reason).toBe('redirect');
    } finally {
      await closeServer(server);
    }
  });

  test('gives up after too many redirects', async () => {
    let hits = 0;
    const { server, origin } = await startServer((_req, res) => {
      hits += 1;
      res.writeHead(302, { Location: '/loop' });
      res.end();
    });
    try {
      const error = await refusal(egressFetch({ allowlist: loopback })(origin));
      expect(error.reason).toBe('too_many_redirects');
      expect(hits).toBe(6);
    } finally {
      await closeServer(server);
    }
  });

  test('honours maxRedirects', async () => {
    let hits = 0;
    const { server, origin } = await startServer((_req, res) => {
      hits += 1;
      res.writeHead(302, { Location: '/loop' });
      res.end();
    });
    try {
      const error = await refusal(
        egressFetch({ allowlist: loopback, maxRedirects: 1 })(origin)
      );
      expect(error.reason).toBe('too_many_redirects');
      expect(hits).toBe(2);
      const zero = await refusal(
        egressFetch({ allowlist: loopback, maxRedirects: 0 })(origin)
      );
      expect(zero.reason).toBe('too_many_redirects');
    } finally {
      await closeServer(server);
    }
  });

  test('calls onRequest once per hop that went on the wire', async () => {
    const { server, origin } = await startServer((req, res) => {
      if (req.url === '/start') {
        res.writeHead(302, { Location: '/done' });
        res.end();
        return;
      }
      res.end('done');
    });
    const onRequest = jest.fn();
    try {
      await egressFetch({ allowlist: loopback, onRequest })(`${origin}/start`);
      expect(onRequest).toHaveBeenCalledTimes(2);
      onRequest.mockClear();
      await refusal(egressFetch({ allowlist: none, onRequest })(origin));
      expect(onRequest).not.toHaveBeenCalled();
    } finally {
      await closeServer(server);
    }
  });

  test('names the destination with noun in its messages', async () => {
    const error = await refusal(
      egressFetch({ allowlist: none, noun: 'Webhook URL' })(
        'http://127.0.0.1/x'
      )
    );
    expect(error.message).toMatch(/^Webhook URL /);
  });

  test('blocks a host that re-resolves to loopback after the check', async () => {
    let reached = false;
    const { server, port } = await startServer((_req, res) => {
      reached = true;
      res.end('SECRET');
    });
    answerDns({ checked: '93.184.216.34', connected: '127.0.0.1' });
    try {
      const error = await refusal(
        egressFetch({ allowlist: none })(`http://rebind.example:${port}/`)
      );
      expect(error.reason).toBe('non_public_address');
      expect(error.address).toBe('127.0.0.1');
      expect(error.host).toBe('rebind.example');
      expect(reached).toBe(false);
    } finally {
      await closeServer(server);
    }
  });

  test('reaches a hostname whose address a CIDR entry allows', async () => {
    const { server, port } = await startServer((_req, res) => {
      res.end('reached');
    });
    answerDns({ checked: '127.0.0.1', connected: '127.0.0.1' });
    try {
      const response = await egressFetch({
        allowlist: parseEgressAllowlist('127.0.0.0/8'),
      })(`http://internal.example:${port}/`);
      await expect(response.text()).resolves.toBe('reached');
    } finally {
      await closeServer(server);
    }
  });

  test('reaches a host listed by name whatever it resolves to', async () => {
    const { server, port } = await startServer((_req, res) => {
      res.end('reached');
    });
    answerDns({ checked: '127.0.0.1', connected: '127.0.0.1' });
    try {
      const response = await egressFetch({
        allowlist: parseEgressAllowlist('internal.example'),
      })(`http://internal.example:${port}/`);
      await expect(response.text()).resolves.toBe('reached');
    } finally {
      await closeServer(server);
    }
  });

  test('passes through a failure that is not a refusal', async () => {
    const { server, port } = await startServer((_req, res) => {
      res.end();
    });
    await closeServer(server);
    const error: unknown = await egressFetch({ allowlist: loopback })(
      `http://127.0.0.1:${port}/`
    ).catch((error_: unknown) => {
      return error_;
    });
    expect(error).toBeInstanceOf(TypeError);
    expect(error).not.toBeInstanceOf(EgressBlockedError);
  });

  test('passes through a connect failure on a pinned host', async () => {
    const { server, port } = await startServer((_req, res) => {
      res.end();
    });
    await closeServer(server);
    answerDns({ checked: '127.0.0.1', connected: '127.0.0.1' });
    const error: unknown = await egressFetch({
      allowlist: parseEgressAllowlist('127.0.0.0/8'),
    })(`http://down.example:${port}/`).catch((error_: unknown) => {
      return error_;
    });
    expect(error).toBeInstanceOf(TypeError);
    expect(error).not.toBeInstanceOf(EgressBlockedError);
  });

  test('returns a 3xx without a Location header as-is', async () => {
    const { server, origin } = await startServer((_req, res) => {
      res.writeHead(304);
      res.end();
    });
    try {
      const response = await egressFetch({ allowlist: loopback })(origin);
      expect(response.status).toBe(304);
    } finally {
      await closeServer(server);
    }
  });

  test('returns a non-redirect status carrying a Location as-is', async () => {
    const { server, origin } = await startServer((_req, res) => {
      res.writeHead(201, { Location: '/created/1' });
      res.end('created');
    });
    try {
      const response = await egressFetch({ allowlist: loopback })(origin);
      expect(response.status).toBe(201);
    } finally {
      await closeServer(server);
    }
  });
});

// A URL may carry resolved secrets; a refusal's message and fields reach the
// caller, so neither may carry the value.
describe('egressFetch redaction', () => {
  const SECRET = 'Sk-Live-Token9';
  const redact = [{ value: SECRET, replacement: '{{secret:sec_redactme01}}' }];

  const expectRedacted = async (call: Promise<unknown>): Promise<void> => {
    const error = await refusal(call);
    const text = JSON.stringify({
      message: error.message,
      url: error.url,
      host: error.host,
    });
    expect(text.toLowerCase()).not.toContain(SECRET.toLowerCase());
    expect(text).toContain('{{secret:sec_redactme01}}');
  };

  test('an invalid URL', async () => {
    await expectRedacted(
      egressFetch({ allowlist: none, redact })(`http://[${SECRET}/x`)
    );
  });

  test('a literal address that is not publicly routable', async () => {
    await expectRedacted(
      egressFetch({ allowlist: none, redact })(
        `http://127.0.0.1:1/x?key=${SECRET}`
      )
    );
  });

  test('a host that does not resolve', async () => {
    await expectRedacted(
      egressFetch({ allowlist: none, redact })(`http://${SECRET}.invalid/x`)
    );
  });

  test('a host that resolves to a private address', async () => {
    answerDns({ checked: '10.0.0.1', connected: '10.0.0.1' });
    await expectRedacted(
      egressFetch({ allowlist: none, redact })(`http://${SECRET}.example/x`)
    );
  });

  test('a host that resolves to a private address at connect', async () => {
    answerDns({ checked: '8.8.8.8', connected: '127.0.0.1' });
    await expectRedacted(
      egressFetch({ allowlist: none, redact })(
        `http://${SECRET}.example:8080/x`
      )
    );
  });

  test('a redirect to an invalid Location', async () => {
    const { server, origin } = await startServer((_req, res) => {
      res.writeHead(302, { Location: 'http://[bad' });
      res.end();
    });
    try {
      await expectRedacted(
        egressFetch({ allowlist: loopback, redact })(
          `${origin}/x?key=${SECRET}`
        )
      );
    } finally {
      await closeServer(server);
    }
  });

  test('a redirect hop that leaves the allowlist', async () => {
    const { server, origin, port } = await startServer((req, res) => {
      res.writeHead(302, { Location: `http://10.255.255.1${req.url}` });
      res.end();
    });
    try {
      await expectRedacted(
        egressFetch({
          allowlist: parseEgressAllowlist(`127.0.0.1:${port}`),
          redact,
        })(`${origin}/${SECRET}`)
      );
    } finally {
      await closeServer(server);
    }
  });

  test('too many redirects', async () => {
    const { server, origin } = await startServer((req, res) => {
      res.writeHead(302, { Location: req.url ?? '/' });
      res.end();
    });
    try {
      await expectRedacted(
        egressFetch({ allowlist: loopback, redact })(
          `${origin}/loop?key=${SECRET}`
        )
      );
    } finally {
      await closeServer(server);
    }
  });
});
