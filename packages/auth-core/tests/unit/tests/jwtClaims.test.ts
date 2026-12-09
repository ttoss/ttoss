import { type JWTPayload, SignJWT } from 'jose';
import { signJwt, verifyJwt } from 'src/jwt';

const secret = 'test-secret';
const now = () => {
  return Math.floor(Date.now() / 1000);
};

/** Mints with jose, an independent party, so a claim can be left out. */
const mint = async (args: { claims: JWTPayload; typ?: string }) => {
  return new SignJWT(args.claims)
    .setProtectedHeader({ alg: 'HS256', typ: args.typ ?? 'JWT' })
    .sign(new TextEncoder().encode(secret));
};

const valid = {
  sub: 'user_123',
  iss: 'https://issuer.example.com',
  aud: 'https://api.example.com',
};

const verify = (token: string, options: object = {}) => {
  return verifyJwt({
    token,
    secret,
    audience: 'https://api.example.com',
    issuer: 'https://issuer.example.com',
    ...options,
  });
};

test('accepts a token whose exp, aud and iss match', async () => {
  const token = await mint({ claims: { ...valid, exp: now() + 60 } });
  expect(verify(token)).toMatchObject({ sub: 'user_123' });
});

test('refuses a token without exp', async () => {
  const token = await mint({ claims: valid });
  expect(verify(token)).toBeNull();
});

test('refuses a non-numeric exp', async () => {
  const token = await mint({ claims: { ...valid, exp: 'never' as never } });
  expect(verify(token)).toBeNull();
});

test('refuses a token whose nbf is in the future', async () => {
  const token = await mint({
    claims: { ...valid, exp: now() + 120, nbf: now() + 60 },
  });
  expect(verify(token)).toBeNull();
});

test('accepts a future nbf inside clockToleranceSeconds', async () => {
  const token = await mint({
    claims: { ...valid, exp: now() + 120, nbf: now() + 5 },
  });
  expect(verify(token, { clockToleranceSeconds: 10 })).not.toBeNull();
});

test('accepts a just-expired token inside clockToleranceSeconds', async () => {
  const token = await mint({ claims: { ...valid, exp: now() - 5 } });
  expect(verify(token)).toBeNull();
  expect(verify(token, { clockToleranceSeconds: 10 })).not.toBeNull();
});

test('refuses a token whose aud differs', async () => {
  const token = await mint({
    claims: { ...valid, aud: 'https://other.example.com', exp: now() + 60 },
  });
  expect(verify(token)).toBeNull();
});

test('refuses a token without aud when an audience is required', async () => {
  const { aud: _aud, ...claims } = valid;
  const token = await mint({ claims: { ...claims, exp: now() + 60 } });
  expect(verify(token)).toBeNull();
});

test('matches an aud array against an audience list', async () => {
  const token = await mint({
    claims: {
      ...valid,
      aud: ['a', 'https://api.example.com'],
      exp: now() + 60,
    },
  });
  expect(verify(token)).not.toBeNull();
  expect(verify(token, { audience: ['b', 'a'] })).not.toBeNull();
  expect(verify(token, { audience: ['b', 'c'] })).toBeNull();
});

test('refuses a token whose iss differs', async () => {
  const token = await mint({
    claims: { ...valid, iss: 'https://evil.example.com', exp: now() + 60 },
  });
  expect(verify(token)).toBeNull();
});

test('skips the aud and iss checks only when opted out with null', async () => {
  const token = await mint({ claims: { sub: 'u', exp: now() + 60 } });
  expect(verify(token)).toBeNull();
  expect(verify(token, { audience: null, issuer: null })).toMatchObject({
    sub: 'u',
  });
});

test('fails closed when a JavaScript caller omits audience and issuer', async () => {
  const token = await mint({ claims: { sub: 'u', exp: now() + 60 } });
  // @ts-expect-error audience and issuer are required
  expect(verifyJwt({ token, secret })).toBeNull();
});

test('refuses a token whose typ differs from the expected one', async () => {
  const token = await mint({ claims: { ...valid, exp: now() + 60 } });
  expect(verify(token, { typ: 'at+jwt' })).toBeNull();
});

test('compares typ case-insensitively, ignoring an application/ prefix', async () => {
  const token = await mint({
    claims: { ...valid, exp: now() + 60 },
    typ: 'application/AT+JWT',
  });
  expect(verify(token, { typ: 'at+jwt' })).not.toBeNull();
});

test('signJwt refuses to mint a token without an expiry', () => {
  expect(() => {
    // @ts-expect-error an expiry is required
    return signJwt({ payload: { sub: 'u' }, secret });
  }).toThrow('expiresInSeconds');
});

test('signJwt keeps an explicit exp', () => {
  const exp = now() + 30;
  const token = signJwt({ payload: { ...valid, exp }, secret });
  expect(verify(token)?.exp).toBe(exp);
});
