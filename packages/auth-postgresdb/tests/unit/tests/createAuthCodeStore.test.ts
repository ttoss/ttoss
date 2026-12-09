import { hashAuthorizationCode } from '@ttoss/auth-core';
import type { OAuthAuthCode } from 'src/models/OAuthAuthCode';
import { createAuthCodeStore } from 'src/stores/createAuthCodeStore';

const setup = () => {
  const model = {
    upsert: jest.fn(),
    getAttributes: () => {
      return { codeHash: {} };
    },
  };
  const store = createAuthCodeStore({
    model: model as unknown as typeof OAuthAuthCode,
  });
  return { model, store };
};

const CODE = 'plaintext-authorization-code';
const CODE_HASH = hashAuthorizationCode({ code: CODE });
const EXPIRES_AT = 1_700_000_600_000;

test('persists the code hash, never the code itself', async () => {
  const { model, store } = setup();

  await store.save({
    code: CODE,
    clientId: 'client-1',
    redirectUri: 'https://claude.ai/callback',
    codeChallenge: 'challenge',
    scopes: ['mcp:access'],
    subject: 'user-1',
    expiresAt: EXPIRES_AT,
  });

  expect(model.upsert).toHaveBeenCalledWith({
    codeHash: CODE_HASH,
    clientId: 'client-1',
    redirectUri: 'https://claude.ai/callback',
    codeChallenge: 'challenge',
    scopes: ['mcp:access'],
    subject: 'user-1',
    expiresAt: new Date(EXPIRES_AT),
  });
  expect(JSON.stringify(model.upsert.mock.calls[0])).not.toContain(CODE);
});

test('consume refuses a model not registered on a Sequelize instance', async () => {
  const { store } = setup();

  await expect(store.consume(CODE)).rejects.toThrow(
    'OAuthAuthCode is not registered on a Sequelize instance'
  );
});
