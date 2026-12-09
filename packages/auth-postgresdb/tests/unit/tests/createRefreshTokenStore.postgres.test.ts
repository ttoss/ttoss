import { createRefreshRotation, type OAuthClient } from '@ttoss/auth-core';
import { oauthModels } from 'dist/index';
import { createRefreshTokenStore } from 'src/stores/createRefreshTokenStore';

import { startPostgres } from './postgres';

jest.setTimeout(120000);

let stop: () => Promise<void>;

beforeAll(async () => {
  ({ stop } = await startPostgres({ models: [oauthModels.OAuthRefreshToken] }));
});

afterAll(async () => {
  await stop();
});

const client: OAuthClient = { client_id: 'client-1', redirect_uris: [] };

test('reuse revokes only its own family; the owner’s other session still refreshes', async () => {
  const rotation = createRefreshRotation({
    store: createRefreshTokenStore({ model: oauthModels.OAuthRefreshToken }),
    revokeOnReuse: 'family',
  });
  const refresh = (refreshToken: string) => {
    return rotation.onRefreshToken({ refreshToken, client, scopes: [] });
  };

  const first = await rotation.issue({
    client,
    subject: 'user-1',
    scopes: [],
    familyId: 'family-a',
  });
  const other = await rotation.issue({
    client,
    subject: 'user-1',
    scopes: [],
    familyId: 'family-b',
  });

  await expect(refresh(first)).resolves.toMatchObject({
    subject: 'user-1',
    familyId: 'family-a',
  });
  await expect(refresh(first)).resolves.toBeUndefined();

  await expect(
    oauthModels.OAuthRefreshToken.count({ where: { familyId: 'family-a' } })
  ).resolves.toBe(0);
  await expect(refresh(other)).resolves.toMatchObject({
    familyId: 'family-b',
  });
});
