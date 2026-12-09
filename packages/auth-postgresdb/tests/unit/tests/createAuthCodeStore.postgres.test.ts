import { createHash } from 'node:crypto';

import {
  PostgreSqlContainer,
  type StartedPostgreSqlContainer,
} from '@testcontainers/postgresql';
import { createMemoryClientStore, createOAuthHandlers } from '@ttoss/auth-core';
import { Sequelize } from '@ttoss/postgresdb';
import { oauthModels } from 'dist/index';
import { createAuthCodeStore } from 'src/stores/createAuthCodeStore';

jest.setTimeout(120000);

/**
 * Single use is a property of the database, not of a model double: concurrent
 * exchanges run against a real Postgres, `TEST_DATABASE_URL` when set, a
 * throwaway container otherwise.
 */
let sequelize: Sequelize;
let container: StartedPostgreSqlContainer | undefined;

beforeAll(async () => {
  let url = process.env.TEST_DATABASE_URL;
  if (!url) {
    container = await new PostgreSqlContainer('postgres:16-alpine').start();
    url = container.getConnectionUri();
  }
  sequelize = new Sequelize(url, {
    logging: false,
    define: { underscored: true },
    models: [oauthModels.OAuthAuthCode],
    pool: { max: 20 },
  });
  await oauthModels.OAuthAuthCode.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
  await container?.stop();
});

const CODE_VERIFIER = 'a-very-long-random-pkce-code-verifier-value-1234567890';
const CODE_CHALLENGE = createHash('sha256')
  .update(CODE_VERIFIER)
  .digest('base64url');
const REDIRECT_URI = 'https://app.example.com/callback';
const CONCURRENT_REQUESTS = 10;

test('redeems a code once under concurrent token requests', async () => {
  const server = createOAuthHandlers({
    issuer: 'https://api.example.com',
    clientStore: createMemoryClientStore([
      {
        client_id: 'public-client',
        redirect_uris: [REDIRECT_URI],
        token_endpoint_auth_method: 'none',
      },
    ]),
    authCodeStore: createAuthCodeStore({ model: oauthModels.OAuthAuthCode }),
    issueTokens: () => {
      return { accessToken: 'access-token-value' };
    },
    onAuthorize: () => {
      return { approved: true, subject: 'user-1' };
    },
  });

  const authorized = await server.authorize({
    query: {
      response_type: 'code',
      client_id: 'public-client',
      redirect_uri: REDIRECT_URI,
      code_challenge: CODE_CHALLENGE,
      code_challenge_method: 'S256',
    },
    body: {},
    headers: {},
  });
  const code = new URL(authorized.redirect!).searchParams.get('code');

  const responses = await Promise.all(
    Array.from({ length: CONCURRENT_REQUESTS }, () => {
      return server.token({
        query: {},
        body: {
          grant_type: 'authorization_code',
          code,
          redirect_uri: REDIRECT_URI,
          client_id: 'public-client',
          code_verifier: CODE_VERIFIER,
        },
        headers: {},
      });
    })
  );

  expect(
    responses
      .map((response) => {
        return response.status;
      })
      .sort()
  ).toEqual([200, ...Array(CONCURRENT_REQUESTS - 1).fill(400)]);
  await expect(oauthModels.OAuthAuthCode.count()).resolves.toBe(0);
});

test('consume returns the saved code once, by hash, echoing the plaintext', async () => {
  const store = createAuthCodeStore({ model: oauthModels.OAuthAuthCode });
  const code = {
    code: 'plaintext-authorization-code',
    clientId: 'client-1',
    redirectUri: REDIRECT_URI,
    codeChallenge: CODE_CHALLENGE,
    scopes: ['mcp:access'],
    subject: 'user-1',
    expiresAt: 1_700_000_600_000,
  };

  await store.save(code);

  await expect(store.consume(code.code)).resolves.toEqual(code);
  await expect(store.consume(code.code)).resolves.toBeUndefined();
});
