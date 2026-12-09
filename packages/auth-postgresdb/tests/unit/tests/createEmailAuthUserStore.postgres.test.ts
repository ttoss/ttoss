import { authModels } from 'dist/index';
import { createEmailAuthUserStore } from 'src/stores/createEmailAuthUserStore';

import { startPostgres } from './postgres';

jest.setTimeout(120000);

let stop: () => Promise<void>;

beforeAll(async () => {
  ({ stop } = await startPostgres({ models: [authModels.AuthUser] }));
});

afterAll(async () => {
  await stop();
});

const store = createEmailAuthUserStore({ model: authModels.AuthUser });

test('creates a user and finds it by email', async () => {
  const created = await store.create({
    email: 'ada@example.com',
    passwordHash: null,
    emailVerified: false,
  });

  expect(created).toEqual({
    id: expect.any(String),
    email: 'ada@example.com',
    passwordHash: null,
    emailVerified: false,
  });
  await expect(store.findByEmail('ada@example.com')).resolves.toEqual(created);
  await expect(store.findByEmail('nobody@example.com')).resolves.toBeNull();
});

test('updates only the fields given', async () => {
  const user = await store.create({
    email: 'bob@example.com',
    passwordHash: 'hash-1',
    emailVerified: false,
  });

  await expect(
    store.update({ id: user.id, emailVerified: true })
  ).resolves.toEqual({ ...user, emailVerified: true });
  await expect(
    store.update({ id: user.id, passwordHash: 'hash-2' })
  ).resolves.toEqual({ ...user, emailVerified: true, passwordHash: 'hash-2' });
});

test('creates one user for two concurrent sign-ups of one address', async () => {
  const results = await Promise.allSettled(
    Array.from({ length: 2 }, () => {
      return store.create({
        email: 'twice@example.com',
        passwordHash: null,
        emailVerified: false,
      });
    })
  );

  expect(
    results.filter((result) => {
      return result.status === 'fulfilled';
    })
  ).toHaveLength(1);
  await expect(
    authModels.AuthUser.count({ where: { email: 'twice@example.com' } })
  ).resolves.toBe(1);
});
