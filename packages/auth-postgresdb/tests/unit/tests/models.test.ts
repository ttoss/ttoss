import { Sequelize } from '@ttoss/postgresdb';
import { authModels, oauthModels } from 'dist/index';

/**
 * Registers the models against a Sequelize instance that never connects, which
 * is enough to assert the schema the `ttoss-postgresdb sync` CLI will create.
 */
const sequelize = new Sequelize({
  dialect: 'postgres',
  logging: false,
  define: { underscored: true },
  models: [...Object.values(oauthModels), ...Object.values(authModels)],
});

afterAll(async () => {
  await sequelize.close();
});

test('registers every OAuth model on the app connection', () => {
  expect(Object.keys(oauthModels)).toEqual([
    'OAuthAuthCode',
    'OAuthClient',
    'OAuthConsent',
    'OAuthPendingAuthorization',
    'OAuthRefreshToken',
  ]);
});

test.each([
  [oauthModels.OAuthAuthCode, 'oauth_auth_codes', 'codeHash'],
  [oauthModels.OAuthClient, 'oauth_clients', 'clientId'],
  [oauthModels.OAuthConsent, 'oauth_consents', 'codeChallenge'],
  [oauthModels.OAuthPendingAuthorization, 'oauth_pending_authorizations', 'id'],
  [oauthModels.OAuthRefreshToken, 'oauth_refresh_tokens', 'tokenHash'],
])('%# maps to table %s keyed by %s', (model, tableName, primaryKey) => {
  expect(model.getTableName()).toBe(tableName);
  expect(model.primaryKeyAttributes).toEqual([primaryKey]);
});

test('stores hashes, never plaintext codes, tokens, or secrets', () => {
  expect(Object.keys(oauthModels.OAuthAuthCode.getAttributes())).not.toContain(
    'code'
  );
  expect(
    Object.keys(oauthModels.OAuthRefreshToken.getAttributes())
  ).not.toContain('token');

  const clientAttributes = Object.keys(oauthModels.OAuthClient.getAttributes());
  expect(clientAttributes).not.toContain('clientSecret');
  expect(clientAttributes).toContain('clientSecretHash');
  expect(oauthModels.OAuthClient.getAttributes().clientSecretHash?.field).toBe(
    'client_secret_hash'
  );
});

test('underscores column names so the schema is snake_case', () => {
  expect(oauthModels.OAuthRefreshToken.getAttributes().consumedAt?.field).toBe(
    'consumed_at'
  );
  expect(oauthModels.OAuthClient.getAttributes().redirectUris?.field).toBe(
    'redirect_uris'
  );
  expect(
    oauthModels.OAuthPendingAuthorization.getAttributes().resumeSecretHash
      ?.field
  ).toBe('resume_secret_hash');
});

test('exposes attributes through Sequelize, unshadowed by class fields', () => {
  const instance = oauthModels.OAuthRefreshToken.build({
    tokenHash: 'hash-1',
    clientId: 'client-1',
    subject: 'user-1',
    scopes: ['mcp:access'],
    expiresAt: new Date(1_700_000_000_000),
    consumedAt: null,
  });

  expect(instance.tokenHash).toBe('hash-1');
  expect(instance.scopes).toEqual(['mcp:access']);
  expect(instance.consumedAt).toBeNull();
});

test('keeps a live refresh token consumedAt nullable', () => {
  expect(
    oauthModels.OAuthRefreshToken.getAttributes().consumedAt?.allowNull
  ).toBe(true);
  expect(oauthModels.OAuthRefreshToken.getAttributes().familyId?.field).toBe(
    'family_id'
  );
  expect(
    oauthModels.OAuthRefreshToken.getAttributes().expiresAt?.allowNull
  ).toBe(false);
});

test.each([
  [authModels.AuthAccessToken, 'auth_access_tokens', ['tokenHash']],
  [authModels.AuthMailRequest, 'auth_mail_requests', ['id']],
  [
    authModels.AuthOneTimeToken,
    'auth_one_time_tokens',
    ['tokenHash', 'purpose'],
  ],
  [authModels.AuthUser, 'auth_users', ['id']],
])(
  '%# maps auth model to table %s keyed by %s',
  (model, tableName, primaryKey) => {
    expect(model.getTableName()).toBe(tableName);
    expect(model.primaryKeyAttributes).toEqual(primaryKey);
  }
);

test('stores auth tokens and passwords by hash only', () => {
  for (const model of [
    authModels.AuthAccessToken,
    authModels.AuthOneTimeToken,
  ]) {
    const attributes = Object.keys(model.getAttributes());
    expect(attributes).toContain('tokenHash');
    expect(attributes).not.toContain('token');
  }
  const userAttributes = Object.keys(authModels.AuthUser.getAttributes());
  expect(userAttributes).toContain('passwordHash');
  expect(userAttributes).not.toContain('password');
});
