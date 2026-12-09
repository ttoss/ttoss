import {
  createOAuthClient,
  generatePkce,
  generateState,
  type OAuthProvider,
  OAuthTokenError,
} from 'src/index';

const provider: OAuthProvider = {
  authorizationUrl: 'https://provider.example/authorize',
  tokenUrl: 'https://provider.example/token',
  clientId: 'my-client-id',
  clientSecret: 'my-client-secret',
};

type Call = { url: string; init: RequestInit };

const fakeFetch = (respond: () => Response) => {
  const calls: Call[] = [];
  const fetch = async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init: init ?? {} });
    return respond();
  };
  return { fetch: fetch as typeof globalThis.fetch, calls };
};

const json = (body: unknown, status = 200) => {
  return () => {
    return new Response(JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json' },
    });
  };
};

const bodyOf = (call: Call) => {
  return new URLSearchParams(String(call.init.body));
};

const headerOf = (call: Call, name: string) => {
  return new Headers(call.init.headers).get(name);
};

describe('state and PKCE', () => {
  test('generateState is 43 url-safe characters, fresh each call', () => {
    const a = generateState();
    expect(a).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(generateState()).not.toBe(a);
  });

  test('generatePkce derives an S256 challenge from a 64-character verifier', async () => {
    const { codeVerifier, codeChallenge, codeChallengeMethod } = generatePkce();
    expect(codeVerifier).toMatch(/^[A-Za-z0-9_-]{64}$/);
    expect(codeChallengeMethod).toBe('S256');
    const { createHash } = await import('node:crypto');
    expect(codeChallenge).toBe(
      createHash('sha256').update(codeVerifier).digest('base64url')
    );
  });

  test('buildAuthUrl sends the PKCE challenge, and exchangeCode the verifier', async () => {
    const { fetch, calls } = fakeFetch(json({ access_token: 'a' }));
    const client = createOAuthClient({ ...provider, fetch });
    const pkce = generatePkce();
    const url = new URL(
      client.buildAuthUrl({
        redirectUri: 'https://app.example/cb',
        scope: 'read',
        state: 's',
        codeChallenge: pkce.codeChallenge,
      })
    );
    expect(url.searchParams.get('code_challenge')).toBe(pkce.codeChallenge);
    expect(url.searchParams.get('code_challenge_method')).toBe('S256');

    await client.exchangeCode({
      code: 'c',
      redirectUri: 'https://app.example/cb',
      codeVerifier: pkce.codeVerifier,
    });
    expect(bodyOf(calls[0]!).get('code_verifier')).toBe(pkce.codeVerifier);
  });

  test('extraParams never override a standard parameter', () => {
    const client = createOAuthClient(provider);
    const url = new URL(
      client.buildAuthUrl({
        redirectUri: 'https://app.example/cb',
        scope: 'read',
        state: 's',
        extraParams: {
          state: 'forged',
          response_type: 'token',
          prompt: 'consent',
        },
      })
    );
    expect(url.searchParams.get('state')).toBe('s');
    expect(url.searchParams.get('response_type')).toBe('code');
    expect(url.searchParams.get('prompt')).toBe('consent');
  });
});

describe('token endpoint client authentication', () => {
  test('client_secret_basic sends a form-encoded Basic header and no secret in the body', async () => {
    const { fetch, calls } = fakeFetch(json({ access_token: 'a' }));
    const client = createOAuthClient({
      ...provider,
      clientId: 'id:with space',
      tokenEndpointAuthMethod: 'client_secret_basic',
      fetch,
    });
    await client.exchangeCode({ code: 'c', redirectUri: 'https://app/cb' });

    const expected = Buffer.from(
      `${encodeURIComponent('id:with space')}:${encodeURIComponent('my-client-secret')}`
    ).toString('base64');
    expect(headerOf(calls[0]!, 'authorization')).toBe(`Basic ${expected}`);
    expect(bodyOf(calls[0]!).has('client_secret')).toBe(false);
    expect(bodyOf(calls[0]!).has('client_id')).toBe(false);
  });

  test('none sends only the client id, for a public client without a secret', async () => {
    const { fetch, calls } = fakeFetch(json({ access_token: 'a' }));
    const client = createOAuthClient({
      authorizationUrl: provider.authorizationUrl,
      tokenUrl: provider.tokenUrl,
      clientId: 'public-client',
      tokenEndpointAuthMethod: 'none',
      fetch,
    });
    await client.refreshAccessToken('r');
    expect(bodyOf(calls[0]!).get('client_id')).toBe('public-client');
    expect(bodyOf(calls[0]!).has('client_secret')).toBe(false);
    expect(headerOf(calls[0]!, 'authorization')).toBeNull();
  });

  test('a confidential method without a secret is refused when the client is created', () => {
    expect(() => {
      return createOAuthClient({
        authorizationUrl: provider.authorizationUrl,
        tokenUrl: provider.tokenUrl,
        clientId: 'id',
      });
    }).toThrow(TypeError);
  });

  test('every token request asks for JSON', async () => {
    const { fetch, calls } = fakeFetch(json({ access_token: 'a' }));
    const client = createOAuthClient({ ...provider, fetch });
    await client.refreshAccessToken('r');
    expect(headerOf(calls[0]!, 'accept')).toBe('application/json');
  });
});

describe('token responses', () => {
  test('refresh_token, expires_in and scope are null when the provider omits them', async () => {
    const { fetch } = fakeFetch(json({ access_token: 'a' }));
    const client = createOAuthClient({ ...provider, fetch });
    await expect(client.refreshAccessToken('r')).resolves.toEqual({
      accessToken: 'a',
      refreshToken: null,
      expiresIn: null,
      scope: null,
      raw: { access_token: 'a' },
    });
  });

  test('scope is split on whitespace and expires_in may arrive as a string', async () => {
    const { fetch } = fakeFetch(
      json({ access_token: 'a', scope: 'read  write', expires_in: '60' })
    );
    const client = createOAuthClient({ ...provider, fetch });
    const result = await client.refreshAccessToken('r');
    expect(result.scope).toEqual(['read', 'write']);
    expect(result.expiresIn).toBe(60);
  });

  test('a form-encoded answer is parsed', async () => {
    const { fetch } = fakeFetch(() => {
      return new Response('access_token=a&refresh_token=b&expires_in=10', {
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
      });
    });
    const client = createOAuthClient({ ...provider, fetch });
    const result = await client.refreshAccessToken('r');
    expect(result).toMatchObject({
      accessToken: 'a',
      refreshToken: 'b',
      expiresIn: 10,
    });
  });

  test('an answer without access_token is an error, not the string "undefined"', async () => {
    const { fetch } = fakeFetch(json({ token_type: 'bearer' }));
    const client = createOAuthClient({ ...provider, fetch });
    await expect(client.refreshAccessToken('r')).rejects.toBeInstanceOf(
      OAuthTokenError
    );
  });

  test('a non-2xx answer throws OAuthTokenError with the status and RFC 6749 error', async () => {
    const { fetch } = fakeFetch(
      json({ error: 'invalid_grant', error_description: 'expired' }, 400)
    );
    const client = createOAuthClient({ ...provider, fetch });
    const error = await client.refreshAccessToken('r').catch((error_) => {
      return error_;
    });
    expect(error).toBeInstanceOf(OAuthTokenError);
    expect(error).toMatchObject({
      status: 400,
      error: 'invalid_grant',
      description: 'expired',
    });
    expect(error.message).toContain('OAuth token request failed: 400');
  });

  test('a 200 carrying an error field is an error, as GitHub answers', async () => {
    const { fetch } = fakeFetch(json({ error: 'bad_verification_code' }));
    const client = createOAuthClient({ ...provider, fetch });
    await expect(client.refreshAccessToken('r')).rejects.toMatchObject({
      status: 200,
      error: 'bad_verification_code',
    });
  });

  test.each(['[]', 'null', '"token"'])(
    'a 200 whose JSON is %s is an error',
    async (text) => {
      const { fetch } = fakeFetch(() => {
        return new Response(text, {
          headers: { 'content-type': 'application/json' },
        });
      });
      const client = createOAuthClient({ ...provider, fetch });
      await expect(client.refreshAccessToken('r')).rejects.toBeInstanceOf(
        OAuthTokenError
      );
    }
  );

  test('a 5xx with a body that is not JSON keeps the status and no error code', async () => {
    const { fetch } = fakeFetch(() => {
      return new Response('<html>bad gateway</html>', { status: 502 });
    });
    const client = createOAuthClient({ ...provider, fetch });
    await expect(client.refreshAccessToken('r')).rejects.toMatchObject({
      status: 502,
      error: null,
      description: null,
    });
  });

  test('an answer larger than maxResponseBytes is refused', async () => {
    const { fetch } = fakeFetch(
      json({ access_token: 'a', padding: 'x'.repeat(2048) })
    );
    const client = createOAuthClient({
      ...provider,
      fetch,
      maxResponseBytes: 1024,
    });
    await expect(client.refreshAccessToken('r')).rejects.toMatchObject({
      status: 200,
      error: null,
    });
  });
});

describe('client credentials grant', () => {
  test('requests a token for the client itself, with an optional scope', async () => {
    const { fetch, calls } = fakeFetch(json({ access_token: 'app' }));
    const client = createOAuthClient({
      ...provider,
      tokenEndpointAuthMethod: 'client_secret_basic',
      fetch,
    });
    const result = await client.requestClientCredentialsToken({
      scope: ['a', 'b'],
    });
    expect(result.accessToken).toBe('app');
    expect(bodyOf(calls[0]!).get('grant_type')).toBe('client_credentials');
    expect(bodyOf(calls[0]!).get('scope')).toBe('a b');
  });

  test('omits scope when none is given', async () => {
    const { fetch, calls } = fakeFetch(json({ access_token: 'app' }));
    const client = createOAuthClient({ ...provider, fetch });
    await client.requestClientCredentialsToken();
    expect(bodyOf(calls[0]!).has('scope')).toBe(false);
  });
});

describe('revokeToken (RFC 7009)', () => {
  test('posts the token and its type hint to the revocation endpoint', async () => {
    const { fetch, calls } = fakeFetch(() => {
      return new Response(null, { status: 200 });
    });
    const client = createOAuthClient({
      ...provider,
      revocationUrl: 'https://provider.example/revoke',
      fetch,
    });
    await client.revokeToken({ token: 'r', tokenTypeHint: 'refresh_token' });
    expect(calls[0]!.url).toBe('https://provider.example/revoke');
    expect(bodyOf(calls[0]!).get('token')).toBe('r');
    expect(bodyOf(calls[0]!).get('token_type_hint')).toBe('refresh_token');
    expect(bodyOf(calls[0]!).get('client_secret')).toBe('my-client-secret');
  });

  test('a refused revocation throws OAuthTokenError', async () => {
    const { fetch } = fakeFetch(json({ error: 'unsupported_token_type' }, 400));
    const client = createOAuthClient({
      ...provider,
      revocationUrl: 'https://provider.example/revoke',
      fetch,
    });
    await expect(client.revokeToken({ token: 'r' })).rejects.toMatchObject({
      status: 400,
      error: 'unsupported_token_type',
    });
  });

  test('a provider without a revocation endpoint refuses the call', async () => {
    const client = createOAuthClient(provider);
    await expect(client.revokeToken({ token: 'r' })).rejects.toThrow(TypeError);
  });
});
