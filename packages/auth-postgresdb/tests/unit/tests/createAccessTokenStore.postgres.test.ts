import { authModels } from 'dist/index';
import { createAccessTokenStore } from 'src/stores/createAccessTokenStore';

import { startPostgres } from './postgres';

jest.setTimeout(120000);

let stop: () => Promise<void>;

beforeAll(async () => {
  ({ stop } = await startPostgres({ models: [authModels.AuthAccessToken] }));
});

afterAll(async () => {
  await stop();
});

const store = createAccessTokenStore({ model: authModels.AuthAccessToken });

const token = {
  tokenHash: 'hash-full',
  clientId: 'client-1',
  subject: 'user-1',
  scopes: ['read', 'write'],
  expiresAt: 1_900_000_000_000,
  lastUsedAt: 1_800_000_000_000,
  displayPrefix: 'oca_3f2a…',
  createdAt: 1_700_000_000_000,
};

test('reads back every field it saved', async () => {
  await store.save(token);

  await expect(store.get(token.tokenHash)).resolves.toEqual(token);
});

test('omits the optional fields a token was saved without', async () => {
  const bare = {
    tokenHash: 'hash-bare',
    clientId: 'client-1',
    subject: 'user-bare',
    scopes: [],
    expiresAt: null,
  };
  await store.save(bare);

  await expect(store.get('hash-bare')).resolves.toEqual(bare);
  await expect(store.get('unknown')).resolves.toBeUndefined();
});

test('records the last use', async () => {
  await store.save({ ...token, tokenHash: 'hash-touch' });

  await store.touchLastUsed!({
    tokenHash: 'hash-touch',
    lastUsedAt: 1_850_000_000_000,
  });

  await expect(store.get('hash-touch')).resolves.toMatchObject({
    lastUsedAt: 1_850_000_000_000,
  });
});

test('lists and revokes every token of a subject', async () => {
  await store.save({ ...token, tokenHash: 'mine-1', subject: 'user-2' });
  await store.save({ ...token, tokenHash: 'mine-2', subject: 'user-2' });
  await store.save({ ...token, tokenHash: 'other', subject: 'user-3' });

  const listed = await store.listBySubject!('user-2');
  expect(
    listed.map((t) => {
      return t.tokenHash;
    })
  ).toEqual(['mine-1', 'mine-2']);

  await store.deleteBySubject('user-2');

  await expect(store.listBySubject!('user-2')).resolves.toEqual([]);
  await expect(store.get('other')).resolves.toBeDefined();
});

test('delete revokes one token', async () => {
  await store.save({ ...token, tokenHash: 'hash-delete' });

  await store.delete('hash-delete');

  await expect(store.get('hash-delete')).resolves.toBeUndefined();
});
