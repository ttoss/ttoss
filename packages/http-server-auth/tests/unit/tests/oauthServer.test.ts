import { createHash } from 'node:crypto';

import type { ClientStore } from '@ttoss/auth-core';
import { App, bodyParser, type Context } from '@ttoss/http-server';
import {
  createProtectedResourceMetadataMiddleware,
  createSigningKeySet,
  generateSigningKey,
  oauthServer,
} from 'src/index';
import request from 'supertest';

const base64Url = (buffer: Buffer): string => {
  return buffer
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

const CODE_VERIFIER = 'a-very-long-random-pkce-code-verifier-value-1234567890';
const CODE_CHALLENGE = base64Url(
  createHash('sha256').update(CODE_VERIFIER).digest()
);

const createClientStore = (): ClientStore => {
  const clients = new Map(
    [
      {
        client_id: 'client-abc',
        client_secret: 'secret-xyz',
        redirect_uris: ['https://app.example.com/callback'],
      },
    ].map((c) => {
      return [c.client_id, c] as const;
    })
  );
  return {
    get: (id) => {
      return clients.get(id);
    },
    register: (c) => {
      clients.set(c.client_id, c);
    },
  };
};

const createAuthCodeStore = () => {
  const codes = new Map();
  return {
    save: (c: { code: string }) => {
      codes.set(c.code, c);
    },
    consume: (c: string) => {
      const stored = codes.get(c);
      codes.delete(c);
      return stored;
    },
  };
};

const buildApp = (overrides = {}) => {
  const app = new App();
  app.use(bodyParser());
  app.use(
    oauthServer({
      issuer: 'https://api.example.com',
      clientStore: createClientStore(),
      authCodeStore: createAuthCodeStore(),
      issueTokens: () => {
        return {
          accessToken: 'access',
          refreshToken: 'refresh',
          expiresIn: 3600,
        };
      },
      onAuthorize: () => {
        return { approved: true, subject: 'user-1' };
      },
      ...overrides,
    }).routes()
  );
  return app;
};

describe('oauthServer (Koa adapter)', () => {
  test('serves authorization server metadata', async () => {
    const res = await request(buildApp().callback()).get(
      '/.well-known/oauth-authorization-server'
    );
    expect(res.status).toBe(200);
    expect(res.body.token_endpoint).toBe('https://api.example.com/token');
  });

  test('serves the JWKS at the advertised jwks_uri only with signing', async () => {
    const keySet = createSigningKeySet({
      keys: [generateSigningKey()],
      retiredKeyTtl: 3600,
    });
    const app = buildApp({ signing: { keySet } }).callback();

    const metadata = await request(app).get(
      '/.well-known/oauth-authorization-server'
    );
    expect(metadata.body.jwks_uri).toBe(
      'https://api.example.com/.well-known/jwks.json'
    );

    const jwks = await request(app).get('/.well-known/jwks.json');
    expect(jwks.status).toBe(200);
    expect(jwks.body).toEqual(keySet.jwks());

    const without = await request(buildApp().callback()).get(
      '/.well-known/jwks.json'
    );
    expect(without.status).toBe(404);
  });

  test('advertises refresh_token in discovery and registration only with onRefreshToken', async () => {
    const withoutRefresh = buildApp().callback();
    expect(
      (
        await request(withoutRefresh).get(
          '/.well-known/oauth-authorization-server'
        )
      ).body.grant_types_supported
    ).toEqual(['authorization_code']);
    expect(
      (
        await request(withoutRefresh)
          .post('/register')
          .send({ redirect_uris: ['https://client.example.com/cb'] })
      ).body.grant_types
    ).toEqual(['authorization_code']);

    const withRefresh = buildApp({
      onRefreshToken: () => {
        return { subject: 'user-1', scopes: [] };
      },
    }).callback();
    expect(
      (
        await request(withRefresh).get(
          '/.well-known/oauth-authorization-server'
        )
      ).body.grant_types_supported
    ).toEqual(['authorization_code', 'refresh_token']);
    expect(
      (
        await request(withRefresh)
          .post('/register')
          .send({ redirect_uris: ['https://client.example.com/cb'] })
      ).body.grant_types
    ).toEqual(['authorization_code', 'refresh_token']);
  });

  test('does not serve protected-resource metadata unless resource is set', async () => {
    const res = await request(buildApp().callback()).get(
      '/.well-known/oauth-protected-resource'
    );
    expect(res.status).toBe(404);
  });

  test('serves protected-resource metadata when resource is set', async () => {
    const res = await request(
      buildApp({ resource: 'https://mcp.example.com' }).callback()
    ).get('/.well-known/oauth-protected-resource');
    expect(res.status).toBe(200);
    expect(res.body.resource).toBe('https://mcp.example.com');
  });

  test('also serves protected-resource metadata at the RFC 9728 path-derived location', async () => {
    const app = buildApp({ resource: 'https://mcp.example.com/mcp' });

    // RFC 9728 §3.1: the well-known segment goes between host and path, so a
    // client deriving the URL asks here — serving only the root fails it.
    const derived = await request(app.callback()).get(
      '/.well-known/oauth-protected-resource/mcp'
    );
    expect(derived.status).toBe(200);
    expect(derived.body.resource).toBe('https://mcp.example.com/mcp');

    // The root keeps answering the same document for clients that follow the
    // `resource_metadata` value instead of deriving.
    const root = await request(app.callback()).get(
      '/.well-known/oauth-protected-resource'
    );
    expect(root.status).toBe(200);
    expect(root.body).toEqual(derived.body);
  });

  test('authorize redirects with a code (normalizes array query params)', async () => {
    const res = await request(buildApp().callback())
      .get('/authorize')
      // Duplicate client_id exercises the array→string query normalization.
      .query(
        'response_type=code&client_id=client-abc&client_id=client-abc' +
          '&redirect_uri=https://app.example.com/callback' +
          `&code_challenge=${CODE_CHALLENGE}&code_challenge_method=S256&state=s`
      );
    expect(res.status).toBe(302);
    const url = new URL(res.headers.location);
    expect(url.searchParams.get('code')).toBeTruthy();
    expect(url.searchParams.get('state')).toBe('s');
  });

  test('full register → authorize → token round-trip', async () => {
    const app = buildApp();
    const callback = app.callback();

    const reg = await request(callback)
      .post('/register')
      .send({
        redirect_uris: ['https://app.example.com/callback'],
        token_endpoint_auth_method: 'none',
      });
    expect(reg.status).toBe(201);

    const authRes = await request(callback).get('/authorize').query({
      response_type: 'code',
      client_id: reg.body.client_id,
      redirect_uri: 'https://app.example.com/callback',
      code_challenge: CODE_CHALLENGE,
      code_challenge_method: 'S256',
    });
    const code = new URL(authRes.headers.location).searchParams.get('code')!;

    const tokenRes = await request(callback).post('/token').type('form').send({
      grant_type: 'authorization_code',
      code,
      redirect_uri: 'https://app.example.com/callback',
      client_id: reg.body.client_id,
      code_verifier: CODE_VERIFIER,
    });
    expect(tokenRes.status).toBe(200);
    expect(tokenRes.body.access_token).toBe('access');
  });

  test.each([
    ['bad base64', 'Basic !!!not*base64!!!'],
    ['no colon', `Basic ${Buffer.from('client-abc').toString('base64')}`],
    [
      'bad percent-encoding',
      `Basic ${Buffer.from('%zz:secret-xyz').toString('base64')}`,
    ],
  ])(
    'token answers 401 invalid_client with WWW-Authenticate on %s',
    async (_shape, authorization) => {
      const res = await request(buildApp().callback())
        .post('/token')
        .type('form')
        .set('Authorization', authorization)
        .send({ grant_type: 'authorization_code', code: 'x' });
      expect(res.status).toBe(401);
      expect(res.headers['www-authenticate']).toBe('Basic');
      expect(res.body.error).toBe('invalid_client');
    }
  );
});

describe('createProtectedResourceMetadataMiddleware', () => {
  test('serves the metadata document', async () => {
    const app = new App();
    app.use(
      createProtectedResourceMetadataMiddleware({
        resource: 'https://mcp.example.com',
        authorizationServers: ['https://api.example.com'],
      })
    );
    const res = await request(app.callback()).get(
      '/.well-known/oauth-protected-resource'
    );
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      resource: 'https://mcp.example.com',
      authorization_servers: ['https://api.example.com'],
    });
  });

  test('advertises scopes_supported when scopesSupported is set', async () => {
    const app = new App();
    app.use(
      createProtectedResourceMetadataMiddleware({
        resource: 'https://mcp.example.com',
        authorizationServers: ['https://api.example.com'],
        scopesSupported: ['mcp:tools'],
      })
    );
    const res = await request(app.callback()).get(
      '/.well-known/oauth-protected-resource'
    );
    expect(res.body).toEqual({
      resource: 'https://mcp.example.com',
      authorization_servers: ['https://api.example.com'],
      scopes_supported: ['mcp:tools'],
    });
  });

  test('serves the metadata at the path-derived location for a path resource', async () => {
    const app = new App();
    app.use(
      createProtectedResourceMetadataMiddleware({
        resource: 'https://mcp.example.com/mcp',
        authorizationServers: ['https://api.example.com'],
      })
    );

    const derived = await request(app.callback()).get(
      '/.well-known/oauth-protected-resource/mcp'
    );
    expect(derived.status).toBe(200);
    expect(derived.body).toEqual({
      resource: 'https://mcp.example.com/mcp',
      authorization_servers: ['https://api.example.com'],
    });

    const root = await request(app.callback()).get(
      '/.well-known/oauth-protected-resource'
    );
    expect(root.status).toBe(200);
    expect(root.body).toEqual(derived.body);
  });

  test('passes through non-matching requests', async () => {
    const app = new App();
    app.use(
      createProtectedResourceMetadataMiddleware({
        resource: 'https://mcp.example.com',
        authorizationServers: ['https://api.example.com'],
      })
    );
    app.use((ctx: Context) => {
      ctx.body = 'downstream';
    });
    const res = await request(app.callback()).get('/other');
    expect(res.status).toBe(200);
    expect(res.text).toBe('downstream');
  });
});

describe('oauthServer — token revocation (RFC 7009)', () => {
  test('without onRevokeToken, /revoke is not served', async () => {
    const res = await request(buildApp().callback())
      .post('/revoke')
      .type('form')
      .send({ token: 'refresh', client_id: 'client-abc' });
    expect(res.status).toBe(404);
  });

  test('with onRevokeToken, /revoke answers 200 {} and hands over the token', async () => {
    const onRevokeToken = jest.fn();
    const app = buildApp({ onRevokeToken });

    const res = await request(app.callback())
      .post('/revoke')
      .type('form')
      .send({
        token: 'refresh',
        token_type_hint: 'refresh_token',
        client_id: 'client-abc',
        client_secret: 'secret-xyz',
      });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({});
    expect(onRevokeToken).toHaveBeenCalledWith(
      expect.objectContaining({
        token: 'refresh',
        tokenTypeHint: 'refresh_token',
      })
    );

    const metadata = await request(app.callback()).get(
      '/.well-known/oauth-authorization-server'
    );
    expect(metadata.body.revocation_endpoint).toBe(
      'https://api.example.com/revoke'
    );
  });

  test('a client that fails authentication gets 401', async () => {
    const onRevokeToken = jest.fn();
    const res = await request(buildApp({ onRevokeToken }).callback())
      .post('/revoke')
      .type('form')
      .send({ token: 'refresh', client_id: 'client-abc' });
    expect(res.status).toBe(401);
    expect(onRevokeToken).not.toHaveBeenCalled();
  });
});
