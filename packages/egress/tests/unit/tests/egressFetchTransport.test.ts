import {
  egressFetch,
  type EgressTransport,
  parseEgressAllowlist,
} from 'src/index';
import { Agent, fetch as undiciFetch } from 'undici';

import { answerDns, closeServer, refusal, startServer } from './helpers';

const loopback = parseEgressAllowlist('127.0.0.1');

afterEach(() => {
  jest.restoreAllMocks();
});

describe("egressFetch with redirect: 'manual'", () => {
  test('returns the 3xx with its body, unfollowed and with the method kept', async () => {
    let followed = false;
    let method: string | undefined;
    const { server, origin } = await startServer((req, res) => {
      if (req.url === '/next') {
        followed = true;
        res.end('followed');
        return;
      }
      method = req.method;
      res.writeHead(302, { Location: '/next' });
      res.end('moved');
    });
    try {
      const response = await egressFetch({ allowlist: loopback })(origin, {
        method: 'POST',
        body: 'payload',
        redirect: 'manual',
      });
      expect(response.status).toBe(302);
      expect(response.headers.get('location')).toBe('/next');
      await expect(response.text()).resolves.toBe('moved');
      expect(method).toBe('POST');
      expect(followed).toBe(false);
    } finally {
      await closeServer(server);
    }
  });

  test('returns the 3xx with maxRedirects 0', async () => {
    const { server, origin } = await startServer((_req, res) => {
      res.writeHead(301, { Location: '/elsewhere' });
      res.end('moved');
    });
    try {
      const response = await egressFetch({
        allowlist: loopback,
        maxRedirects: 0,
      })(origin, { redirect: 'manual' });
      expect(response.status).toBe(301);
    } finally {
      await closeServer(server);
    }
  });

  test('still refuses before the request', async () => {
    const error = await refusal(
      egressFetch()('http://127.0.0.1/', { redirect: 'manual' })
    );
    expect(error.reason).toBe('non_public_address');
  });

  test('still refuses at connect', async () => {
    const { server, port } = await startServer((_req, res) => {
      res.end('SECRET');
    });
    answerDns({ checked: '93.184.216.34', connected: '127.0.0.1' });
    try {
      const error = await refusal(
        egressFetch()(`http://rebind.example:${port}/`, { redirect: 'manual' })
      );
      expect(error.reason).toBe('non_public_address');
      expect(error.address).toBe('127.0.0.1');
    } finally {
      await closeServer(server);
    }
  });
});

describe('egressFetch on an injected fetch', () => {
  const injected = () => {
    return jest.fn(undiciFetch);
  };

  test('runs the request on it with the egress agent as dispatcher', async () => {
    const { server, port } = await startServer((_req, res) => {
      res.end('injected');
    });
    answerDns({ checked: '127.0.0.1', connected: '127.0.0.1' });
    const fetch = injected();
    try {
      const response = await egressFetch({
        allowlist: parseEgressAllowlist('127.0.0.0/8'),
        fetch,
      })(`http://pinned.example:${port}/hook`, {
        method: 'POST',
        body: 'payload',
        headers: { 'X-Trace': 'kept' },
      });
      await expect(response.text()).resolves.toBe('injected');
      expect(fetch).toHaveBeenCalledTimes(1);
      const [url, init] = fetch.mock.calls[0];
      expect(url).toBe(`http://pinned.example:${port}/hook`);
      expect(init?.method).toBe('POST');
      expect(init?.body).toBe('payload');
      expect(new Headers(init?.headers).get('x-trace')).toBe('kept');
      expect(init?.dispatcher).toBeInstanceOf(Agent);
    } finally {
      await closeServer(server);
    }
  });

  test('runs a request to an address literal on it without a dispatcher', async () => {
    const { server, origin } = await startServer((_req, res) => {
      res.end('literal');
    });
    const fetch = injected();
    try {
      const response = await egressFetch({ allowlist: loopback, fetch })(
        origin
      );
      await expect(response.text()).resolves.toBe('literal');
      expect(fetch.mock.calls[0][1]?.dispatcher).toBeUndefined();
    } finally {
      await closeServer(server);
    }
  });

  test('surfaces a refusal at connect as an EgressBlockedError', async () => {
    let reached = false;
    const { server, port } = await startServer((_req, res) => {
      reached = true;
      res.end('SECRET');
    });
    answerDns({ checked: '93.184.216.34', connected: '127.0.0.1' });
    const fetch = injected();
    try {
      const error = await refusal(
        egressFetch({ fetch, noun: 'Webhook URL' })(
          `http://rebind.example:${port}/`
        )
      );
      expect(fetch).toHaveBeenCalledTimes(1);
      expect(error.reason).toBe('non_public_address');
      expect(error.address).toBe('127.0.0.1');
      expect(error.message).toMatch(/^Webhook URL /);
      expect(reached).toBe(false);
    } finally {
      await closeServer(server);
    }
  });
});

describe('egressFetch on a transport that re-creates its errors', () => {
  // Node's built-in fetch re-creates the lookup's error in its own realm, so
  // the refusal is no longer an `EgressBlockedError` when it surfaces.
  const foreignCopy = (error: unknown): TypeError => {
    const cause = error instanceof Error ? error.cause : undefined;
    const message = cause instanceof Error ? cause.message : String(cause);
    return new TypeError('fetch failed', { cause: new Error(message) });
  };
  const foreignRealm: EgressTransport = async (input, init) => {
    try {
      return await undiciFetch(input, init);
    } catch (error) {
      throw foreignCopy(error);
    }
  };

  test('surfaces a refusal at connect as an EgressBlockedError', async () => {
    let reached = false;
    const { server, port } = await startServer((_req, res) => {
      reached = true;
      res.end('SECRET');
    });
    answerDns({ checked: '93.184.216.34', connected: '127.0.0.1' });
    try {
      const error = await refusal(
        egressFetch({ fetch: foreignRealm })(`http://rebind.example:${port}/`)
      );
      expect(error.reason).toBe('non_public_address');
      expect(error.address).toBe('127.0.0.1');
      expect(reached).toBe(false);
    } finally {
      await closeServer(server);
    }
  });

  test('surfaces an unresolved name at connect as an EgressBlockedError', async () => {
    answerDns({ checked: null, connected: null });
    const error = await refusal(
      egressFetch({ fetch: foreignRealm, unresolved: 'connect' })(
        'http://gone.example/'
      )
    );
    expect(error.reason).toBe('unresolved');
  });
});

describe("egressFetch with unresolved: 'connect'", () => {
  test('sends a name that resolves to nothing with the egress agent as dispatcher', async () => {
    const { server, port } = await startServer((_req, res) => {
      res.end('reached');
    });
    answerDns({ checked: null, connected: '127.0.0.1' });
    const fetch = jest.fn(undiciFetch);
    try {
      const response = await egressFetch({
        allowlist: parseEgressAllowlist('127.0.0.0/8'),
        fetch,
        unresolved: 'connect',
      })(`http://late.example:${port}/`);
      await expect(response.text()).resolves.toBe('reached');
      expect(fetch.mock.calls[0][1]?.dispatcher).toBeInstanceOf(Agent);
    } finally {
      await closeServer(server);
    }
  });

  test('the dispatcher it sends with refuses a private address at connect', async () => {
    let reached = false;
    const { server, port } = await startServer((_req, res) => {
      reached = true;
      res.end('SECRET');
    });
    answerDns({ checked: null, connected: '127.0.0.1' });
    const fetch = jest.fn(undiciFetch);
    try {
      const error = await refusal(
        egressFetch({ fetch, unresolved: 'connect' })(
          `http://late.example:${port}/`
        )
      );
      expect(fetch.mock.calls[0][1]?.dispatcher).toBeInstanceOf(Agent);
      expect(error.reason).toBe('non_public_address');
      expect(error.address).toBe('127.0.0.1');
      expect(reached).toBe(false);
    } finally {
      await closeServer(server);
    }
  });

  test('refuses at connect a name that still resolves to nothing', async () => {
    answerDns({ checked: null, connected: null });
    const error = await refusal(
      egressFetch({ unresolved: 'connect' })('http://late.example/')
    );
    expect(error.reason).toBe('unresolved');
    expect(error.host).toBe('late.example');
    expect(error.message).toMatch(/at connect/);
  });

  test('refuses at connect a name resolving to a private address by then', async () => {
    let reached = false;
    const { server, port } = await startServer((_req, res) => {
      reached = true;
      res.end('SECRET');
    });
    answerDns({ checked: null, connected: '127.0.0.1' });
    try {
      const error = await refusal(
        egressFetch({ unresolved: 'connect' })(`http://late.example:${port}/`)
      );
      expect(error.reason).toBe('non_public_address');
      expect(error.address).toBe('127.0.0.1');
      expect(reached).toBe(false);
    } finally {
      await closeServer(server);
    }
  });

  test('still refuses before the request a name resolving to a private address', async () => {
    answerDns({ checked: '10.0.0.1', connected: '10.0.0.1' });
    const fetch = jest.fn(undiciFetch);
    const error = await refusal(
      egressFetch({ fetch, unresolved: 'connect' })('http://private.example/')
    );
    expect(error.reason).toBe('non_public_address');
    expect(error.address).toBe('10.0.0.1');
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe('egressFetch by default', () => {
  test('refuses before the request a name that resolves to nothing', async () => {
    answerDns({ checked: null, connected: '127.0.0.1' });
    const fetch = jest.fn(undiciFetch);
    const error = await refusal(egressFetch({ fetch })('http://late.example/'));
    expect(error.reason).toBe('unresolved');
    expect(fetch).not.toHaveBeenCalled();
  });

  test("refuses it with unresolved: 'refuse'", async () => {
    answerDns({ checked: null, connected: '127.0.0.1' });
    const fetch = jest.fn(undiciFetch);
    const error = await refusal(
      egressFetch({ fetch, unresolved: 'refuse' })('http://late.example/')
    );
    expect(error.reason).toBe('unresolved');
    expect(fetch).not.toHaveBeenCalled();
  });
});
