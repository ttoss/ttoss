import { type ClientStore, createOAuthHandlers } from '../../../src/index';

const clientStore: ClientStore = {
  get: (clientId) => {
    return clientId === 'client-abc'
      ? {
          client_id: 'client-abc',
          client_secret: 'secret-xyz',
          redirect_uris: ['https://app.example.com/callback'],
        }
      : undefined;
  },
  register: () => {},
};

const server = createOAuthHandlers({
  issuer: 'https://api.example.com',
  clientStore,
  authCodeStore: {
    save: () => {},
    get: () => {
      return undefined;
    },
    delete: () => {},
  },
  issueTokens: () => {
    return { accessToken: 'access-token-value' };
  },
  onAuthorize: () => {
    return { approved: true, subject: 'user-123' };
  },
  onRefreshToken: () => {
    return { subject: 'user-123', scopes: [] };
  },
});

const toBase64 = (value: string): string => {
  return Buffer.from(value).toString('base64');
};

/**
 * Valid body credentials ride along with every malformed header: a server that
 * ignored the header and fell back to the body would answer 400/200, not 401.
 */
const bodies = {
  authorization_code: {
    grant_type: 'authorization_code',
    code: 'x',
    client_id: 'client-abc',
    client_secret: 'secret-xyz',
  },
  refresh_token: {
    grant_type: 'refresh_token',
    refresh_token: 'r',
    client_id: 'client-abc',
    client_secret: 'secret-xyz',
  },
};

const malformedHeaders: Array<[string, string]> = [
  ['bad base64', 'Basic !!!not*base64!!!'],
  ['base64 without padding alignment', 'Basic Y2xpZW50LWFiYzpzZWNyZXQteHl6='],
  ['no colon', `Basic ${toBase64('client-abc')}`],
  ['bad percent-encoding in the id', `Basic ${toBase64('%zz:secret-xyz')}`],
  ['bad percent-encoding in the secret', `Basic ${toBase64('client-abc:%zz')}`],
  ['an empty client id', `Basic ${toBase64(':secret-xyz')}`],
  ['an empty credential', 'Basic '],
];

describe.each(Object.entries(bodies))(
  'token (%s) with a malformed Basic header',
  (_grant, body) => {
    test.each(malformedHeaders)(
      'answers 401 invalid_client on %s',
      async (_shape, authorization) => {
        const res = await server.token({
          query: {},
          body,
          headers: { authorization },
        });
        expect(res).toEqual({
          status: 401,
          headers: { 'WWW-Authenticate': 'Basic' },
          body: {
            error: 'invalid_client',
            error_description: 'client authentication failed',
          },
        });
      }
    );
  }
);

test('a well-formed percent-encoded Basic header authenticates', async () => {
  const res = await server.token({
    query: {},
    body: { grant_type: 'refresh_token', refresh_token: 'r' },
    headers: {
      authorization: `Basic ${toBase64('client%2Dabc:secret%2Dxyz')}`,
    },
  });
  expect(res.status).toBe(200);
});
