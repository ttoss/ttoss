import {
  type ClientStore,
  createMemoryRefreshTokenStore,
  createOAuthHandlers,
  createRefreshRotation,
  type OAuthClient,
  type OAuthServerOptions,
} from '../../../src/index';

/**
 * Token revocation (RFC 7009): served and advertised only when the app
 * supplies `onRevokeToken`, which receives the token and the authenticated
 * client.
 */

const PUBLIC_CLIENT: OAuthClient = {
  client_id: 'cli',
  redirect_uris: ['http://127.0.0.1:5000/callback'],
  token_endpoint_auth_method: 'none',
};

const CONFIDENTIAL_CLIENT: OAuthClient = {
  client_id: 'web',
  client_secret: 'secret',
  redirect_uris: ['https://client.example.com/cb'],
};

const clientStore: ClientStore = {
  get: (clientId) => {
    return [PUBLIC_CLIENT, CONFIDENTIAL_CLIENT].find((client) => {
      return client.client_id === clientId;
    });
  },
  register: () => {},
};

const build = (options: Partial<OAuthServerOptions> = {}) => {
  return createOAuthHandlers({
    issuer: 'https://api.example.com',
    clientStore,
    authCodeStore: {
      save: () => {},
      consume: () => {
        return undefined;
      },
    },
    issueTokens: () => {
      return { accessToken: 'access-token-value' };
    },
    onAuthorize: () => {
      return { approved: true, subject: 'user-123' };
    },
    ...options,
  });
};

const revokeRequest = (body: Record<string, unknown>) => {
  return { query: {}, body, headers: {} };
};

describe('without onRevokeToken', () => {
  test('no revocation endpoint is served or advertised', () => {
    const server = build();

    expect(server.revoke).toBeUndefined();
    expect(server.authorizationServerMetadata().body).not.toHaveProperty(
      'revocation_endpoint'
    );
  });
});

describe('with onRevokeToken', () => {
  test('discovery advertises the revocation endpoint and its auth methods', () => {
    const server = build({ onRevokeToken: jest.fn() });

    expect(server.paths.revoke).toBe('/revoke');
    expect(server.authorizationServerMetadata().body).toMatchObject({
      revocation_endpoint: 'https://api.example.com/revoke',
      revocation_endpoint_auth_methods_supported: [
        'client_secret_basic',
        'client_secret_post',
        'none',
      ],
    });
  });

  test('the path can be overridden', () => {
    const server = build({
      onRevokeToken: jest.fn(),
      endpoints: { revoke: '/oauth/revoke' },
    });

    expect(server.authorizationServerMetadata().body).toMatchObject({
      revocation_endpoint: 'https://api.example.com/oauth/revoke',
    });
  });

  test('a public client revokes with its client_id and gets 200 with an empty object', async () => {
    const onRevokeToken = jest.fn();
    const server = build({ onRevokeToken });

    const response = await server.revoke?.(
      revokeRequest({
        token: 'rt_1',
        token_type_hint: 'refresh_token',
        client_id: 'cli',
      })
    );

    expect(response).toEqual({ status: 200, body: {} });
    expect(onRevokeToken).toHaveBeenCalledWith({
      token: 'rt_1',
      tokenTypeHint: 'refresh_token',
      client: PUBLIC_CLIENT,
    });
  });

  test('a request without token_type_hint passes no hint', async () => {
    const onRevokeToken = jest.fn();
    const server = build({ onRevokeToken });

    await server.revoke?.(revokeRequest({ token: 'rt_1', client_id: 'cli' }));

    expect(onRevokeToken).toHaveBeenCalledWith({
      token: 'rt_1',
      client: PUBLIC_CLIENT,
    });
  });

  test('a confidential client must present its secret', async () => {
    const onRevokeToken = jest.fn();
    const server = build({ onRevokeToken });

    const response = await server.revoke?.(
      revokeRequest({ token: 'rt_1', client_id: 'web', client_secret: 'wrong' })
    );

    expect(response?.status).toBe(401);
    expect(response?.body).toMatchObject({ error: 'invalid_client' });
    expect(onRevokeToken).not.toHaveBeenCalled();
  });

  test('an unknown client is refused', async () => {
    const onRevokeToken = jest.fn();
    const server = build({ onRevokeToken });

    const response = await server.revoke?.(
      revokeRequest({ token: 'rt_1', client_id: 'nobody' })
    );

    expect(response?.status).toBe(401);
    expect(onRevokeToken).not.toHaveBeenCalled();
  });

  test('a request without a token is invalid_request', async () => {
    const onRevokeToken = jest.fn();
    const server = build({ onRevokeToken });

    const response = await server.revoke?.(revokeRequest({ client_id: 'cli' }));

    expect(response?.status).toBe(400);
    expect(response?.body).toMatchObject({ error: 'invalid_request' });
    expect(onRevokeToken).not.toHaveBeenCalled();
  });
});

describe('RefreshRotation.revoke', () => {
  const setup = (revokeOnReuse: 'owner' | 'family' = 'owner') => {
    const store = createMemoryRefreshTokenStore();
    const rotation = createRefreshRotation({ store, revokeOnReuse });
    return { store, rotation };
  };

  test('revokes a token issued to the client and answers its owner', async () => {
    const { rotation } = setup();
    const token = await rotation.issue({
      client: PUBLIC_CLIENT,
      subject: 'user-123',
      scopes: ['read'],
    });

    const owner = await rotation.revoke({ token, client: PUBLIC_CLIENT });

    expect(owner).toEqual({ clientId: 'cli', subject: 'user-123' });
    await expect(
      rotation.onRefreshToken({
        refreshToken: token,
        client: PUBLIC_CLIENT,
        scopes: [],
      })
    ).resolves.toBeUndefined();
  });

  test('revokes the rotated successors of the session too', async () => {
    const { rotation } = setup();
    const first = await rotation.issue({
      client: PUBLIC_CLIENT,
      subject: 'user-123',
      scopes: [],
    });
    const refreshed = await rotation.onRefreshToken({
      refreshToken: first,
      client: PUBLIC_CLIENT,
      scopes: [],
    });
    const second = await rotation.issue({
      client: PUBLIC_CLIENT,
      subject: 'user-123',
      scopes: [],
      familyId: refreshed?.familyId,
    });

    await rotation.revoke({ token: first, client: PUBLIC_CLIENT });

    await expect(
      rotation.onRefreshToken({
        refreshToken: second,
        client: PUBLIC_CLIENT,
        scopes: [],
      })
    ).resolves.toBeUndefined();
  });

  test('with family revocation, the owner keeps their other sessions', async () => {
    const { rotation } = setup('family');
    const revoked = await rotation.issue({
      client: PUBLIC_CLIENT,
      subject: 'user-123',
      scopes: [],
    });
    const other = await rotation.issue({
      client: PUBLIC_CLIENT,
      subject: 'user-123',
      scopes: [],
    });

    await rotation.revoke({ token: revoked, client: PUBLIC_CLIENT });

    await expect(
      rotation.onRefreshToken({
        refreshToken: other,
        client: PUBLIC_CLIENT,
        scopes: [],
      })
    ).resolves.toMatchObject({ subject: 'user-123' });
  });

  test('a token issued to another client is left alone', async () => {
    const { rotation } = setup();
    const token = await rotation.issue({
      client: CONFIDENTIAL_CLIENT,
      subject: 'user-123',
      scopes: [],
    });

    const owner = await rotation.revoke({ token, client: PUBLIC_CLIENT });

    expect(owner).toBeUndefined();
    await expect(
      rotation.onRefreshToken({
        refreshToken: token,
        client: CONFIDENTIAL_CLIENT,
        scopes: [],
      })
    ).resolves.toMatchObject({ subject: 'user-123' });
  });

  test('an unknown token answers undefined', async () => {
    const { rotation } = setup();

    await expect(
      rotation.revoke({ token: 'unknown', client: PUBLIC_CLIENT })
    ).resolves.toBeUndefined();
  });
});
