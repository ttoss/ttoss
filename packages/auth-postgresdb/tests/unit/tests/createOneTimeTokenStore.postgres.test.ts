import { authModels } from 'dist/index';
import { createOneTimeTokenStore } from 'src/stores/createOneTimeTokenStore';

import { startPostgres } from './postgres';

jest.setTimeout(120000);

let stop: () => Promise<void>;

beforeAll(async () => {
  ({ stop } = await startPostgres({ models: [authModels.AuthOneTimeToken] }));
});

afterAll(async () => {
  await stop();
});

const store = createOneTimeTokenStore({ model: authModels.AuthOneTimeToken });

const token = (
  overrides: Partial<{ tokenHash: string; email: string; expires: Date }> = {}
) => {
  return {
    tokenHash: 'hash-1',
    email: 'ada@example.com',
    userId: null,
    purpose: 'emailCode' as const,
    expires: new Date('2030-01-01T00:00:00.000Z'),
    ...overrides,
  };
};

test('finds a saved token by hash and purpose only', async () => {
  await store.save(token({ tokenHash: 'find-1' }));

  await expect(
    store.find({ tokenHash: 'find-1', purpose: 'emailCode' })
  ).resolves.toEqual({ ...token({ tokenHash: 'find-1' }), attempts: 0 });
  await expect(
    store.find({ tokenHash: 'find-1', purpose: 'magicLink' })
  ).resolves.toBeNull();
});

test('finds the latest-expiring outstanding token for an address', async () => {
  await store.save(
    token({
      tokenHash: 'new',
      email: 'newest@example.com',
      expires: new Date('2030-01-02T00:00:00.000Z'),
    })
  );
  await store.save(token({ tokenHash: 'old', email: 'newest@example.com' }));

  await expect(
    store.findByEmail!({ email: 'newest@example.com', purpose: 'emailCode' })
  ).resolves.toMatchObject({ tokenHash: 'new' });
  await expect(
    store.findByEmail!({ email: 'nobody@example.com', purpose: 'emailCode' })
  ).resolves.toBeNull();
});

test('deletes one token once under concurrent redemptions', async () => {
  await store.save(token({ tokenHash: 'race' }));

  const results = await Promise.all(
    Array.from({ length: 10 }, () => {
      return store.delete({ tokenHash: 'race', purpose: 'emailCode' });
    })
  );

  expect(results.filter(Boolean)).toHaveLength(1);
});

test('counts every concurrent wrong guess', async () => {
  await store.save(token({ tokenHash: 'guess' }));

  await Promise.all(
    Array.from({ length: 10 }, () => {
      return store.incrementAttempts!({
        tokenHash: 'guess',
        purpose: 'emailCode',
      });
    })
  );

  await expect(
    store.find({ tokenHash: 'guess', purpose: 'emailCode' })
  ).resolves.toMatchObject({ attempts: 10 });
});

test('deleteFor removes every token of the purpose for the address', async () => {
  await store.save(token({ tokenHash: 'a', email: 'for@example.com' }));
  await store.save(token({ tokenHash: 'b', email: 'for@example.com' }));

  await store.deleteFor({ email: 'for@example.com', purpose: 'emailCode' });

  await expect(
    store.findByEmail!({ email: 'for@example.com', purpose: 'emailCode' })
  ).resolves.toBeNull();
});
