import { createPostgresdbAuthStores } from 'src/createPostgresdbAuthStores';
import type { AuthModels } from 'src/models';

const model = () => {
  return {
    findByPk: jest.fn(),
    findOne: jest.fn(),
    findAll: jest.fn().mockResolvedValue([]),
  };
};

const db = {
  AuthAccessToken: model(),
  AuthMailRequest: model(),
  AuthOneTimeToken: model(),
  AuthUser: model(),
};

const stores = createPostgresdbAuthStores({
  db: db as unknown as AuthModels,
});

test('returns the access-token and email-auth stores', () => {
  expect(Object.keys(stores).sort()).toEqual([
    'accessTokenStore',
    'oneTimeTokenStore',
    'requestRateLimitStore',
    'userStore',
  ]);
});

test('wires each store to its own model', async () => {
  await stores.accessTokenStore.get('hash-1');
  await stores.oneTimeTokenStore.find({
    tokenHash: 'hash-2',
    purpose: 'magicLink',
  });
  await stores.requestRateLimitStore.recent({
    email: 'ada@example.com',
    purpose: 'emailCode',
    since: new Date(0),
  });
  await stores.userStore.findByEmail('ada@example.com');

  expect(db.AuthAccessToken.findByPk).toHaveBeenCalledWith('hash-1');
  expect(db.AuthOneTimeToken.findOne).toHaveBeenCalledWith({
    where: { tokenHash: 'hash-2', purpose: 'magicLink' },
  });
  expect(db.AuthMailRequest.findAll).toHaveBeenCalledTimes(1);
  expect(db.AuthUser.findOne).toHaveBeenCalledWith({
    where: { email: 'ada@example.com' },
  });
});
