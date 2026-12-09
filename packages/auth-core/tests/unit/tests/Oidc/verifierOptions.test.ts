import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import { createOidcVerifier, type OidcFetch } from 'src/Oidc';

const ISSUER = 'https://idp.example.com';
const DISCOVERY_URL = `${ISSUER}/.well-known/openid-configuration`;
const JWKS_URI = `${ISSUER}/keys`;

const setup = async () => {
  const { privateKey, publicKey } = await generateKeyPair('RS256');
  const jwk = { ...(await exportJWK(publicKey)), kid: 'k1', alg: 'RS256' };

  const sign = (claims: { aud?: string } = {}) => {
    const jwt = new SignJWT({ sub: 'user-1' })
      .setProtectedHeader({ alg: 'RS256', kid: 'k1' })
      .setIssuer(ISSUER)
      .setExpirationTime('5m');
    return (claims.aud ? jwt.setAudience(claims.aud) : jwt).sign(privateKey);
  };

  const fetch = jest.fn<ReturnType<OidcFetch>, Parameters<OidcFetch>>(
    async (url) => {
      const body =
        url === DISCOVERY_URL
          ? { issuer: ISSUER, jwks_uri: JWKS_URI }
          : { keys: [jwk] };
      return Response.json(body);
    }
  );

  return { sign, fetch };
};

const requestedUrls = (fetch: jest.Mock) => {
  return fetch.mock.calls.map(([url]) => {
    return url;
  });
};

describe('createOidcVerifier options', () => {
  let globalFetch: jest.SpyInstance;

  beforeEach(() => {
    globalFetch = jest
      .spyOn(global, 'fetch')
      .mockRejectedValue(new Error('global fetch must not be used'));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('the injected fetch receives both the discovery and the JWKS requests', async () => {
    const { sign, fetch } = await setup();
    const verify = createOidcVerifier({ issuer: ISSUER, fetch });

    const payload = await verify(await sign());

    expect(payload.sub).toBe('user-1');
    expect(requestedUrls(fetch)).toEqual([DISCOVERY_URL, JWKS_URI]);
    expect(globalFetch).not.toHaveBeenCalled();
  });

  test('jwksUri skips discovery', async () => {
    const { sign, fetch } = await setup();
    const verify = createOidcVerifier({
      issuer: ISSUER,
      jwksUri: JWKS_URI,
      fetch,
    });

    await verify(await sign());

    expect(requestedUrls(fetch)).toEqual([JWKS_URI]);
  });

  test('a token for another audience is refused', async () => {
    const { sign, fetch } = await setup();
    const verify = createOidcVerifier({
      issuer: ISSUER,
      audience: 'https://api.example.com',
      fetch,
    });

    await expect(
      verify(await sign({ aud: 'https://other.example.com' }))
    ).rejects.toThrow('unexpected "aud" claim value');
    await expect(verify(await sign())).rejects.toThrow(
      'missing required "aud" claim'
    );
  });

  test('a token for one of the audiences is accepted', async () => {
    const { sign, fetch } = await setup();
    const verify = createOidcVerifier({
      issuer: ISSUER,
      audience: ['https://other.example.com', 'https://api.example.com'],
      fetch,
    });

    const payload = await verify(
      await sign({ aud: 'https://api.example.com' })
    );

    expect(payload.aud).toBe('https://api.example.com');
  });

  test('a refused discovery request fails verification and the next call retries discovery', async () => {
    const { sign, fetch } = await setup();
    const refused = new Error('Issuer URL resolves to a private address');
    fetch.mockRejectedValueOnce(refused);
    const verify = createOidcVerifier({ issuer: ISSUER, fetch });
    const token = await sign();

    await expect(verify(token)).rejects.toBe(refused);
    const payload = await verify(token);

    expect(payload.sub).toBe('user-1');
    expect(requestedUrls(fetch)).toEqual([
      DISCOVERY_URL,
      DISCOVERY_URL,
      JWKS_URI,
    ]);
  });

  test('a refused JWKS request fails verification', async () => {
    const { sign, fetch } = await setup();
    const refused = new Error('JWKS URL resolves to a private address');
    fetch.mockRejectedValueOnce(refused);
    const verify = createOidcVerifier({
      issuer: ISSUER,
      jwksUri: JWKS_URI,
      fetch,
    });

    await expect(verify(await sign())).rejects.toBe(refused);
  });

  test('a JWKS response other than 200 fails verification', async () => {
    const { sign, fetch } = await setup();
    fetch.mockResolvedValueOnce(new Response(null, { status: 404 }));
    const verify = createOidcVerifier({
      issuer: ISSUER,
      jwksUri: JWKS_URI,
      fetch,
    });

    await expect(verify(await sign())).rejects.toThrow(
      'Expected 200 OK from the JSON Web Key Set HTTP response'
    );
  });
});
