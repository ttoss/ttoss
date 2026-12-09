import { authModels } from 'dist/index';
import { createRequestRateLimitStore } from 'src/stores/createRequestRateLimitStore';

import { startPostgres } from './postgres';

jest.setTimeout(120000);

let stop: () => Promise<void>;

beforeAll(async () => {
  ({ stop } = await startPostgres({ models: [authModels.AuthMailRequest] }));
});

afterAll(async () => {
  await stop();
});

const store = createRequestRateLimitStore({
  model: authModels.AuthMailRequest,
});

test('returns the requests at or after since, for that address and purpose', async () => {
  const at = (iso: string) => {
    return new Date(iso);
  };
  await store.record({
    email: 'ada@example.com',
    purpose: 'emailCode',
    requestedAt: at('2030-01-01T00:00:00.000Z'),
  });
  await store.record({
    email: 'ada@example.com',
    purpose: 'emailCode',
    requestedAt: at('2030-01-01T01:00:00.000Z'),
  });
  await store.record({
    email: 'ada@example.com',
    purpose: 'magicLink',
    requestedAt: at('2030-01-01T01:00:00.000Z'),
  });
  await store.record({
    email: 'bob@example.com',
    purpose: 'emailCode',
    requestedAt: at('2030-01-01T01:00:00.000Z'),
  });

  await expect(
    store.recent({
      email: 'ada@example.com',
      purpose: 'emailCode',
      since: at('2030-01-01T01:00:00.000Z'),
    })
  ).resolves.toEqual([at('2030-01-01T01:00:00.000Z')]);
});

test('counts every concurrent request', async () => {
  const requestedAt = new Date('2030-02-01T00:00:00.000Z');

  await Promise.all(
    Array.from({ length: 10 }, () => {
      return store.record({
        email: 'burst@example.com',
        purpose: 'emailCode',
        requestedAt,
      });
    })
  );

  await expect(
    store.recent({
      email: 'burst@example.com',
      purpose: 'emailCode',
      since: requestedAt,
    })
  ).resolves.toHaveLength(10);
});
