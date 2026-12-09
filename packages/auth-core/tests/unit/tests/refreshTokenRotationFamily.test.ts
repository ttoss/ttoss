import {
  createMemoryRefreshTokenStore,
  createRefreshRotation,
  type OAuthClient,
  type RefreshTokenStore,
} from '../../../src/index';

const client: OAuthClient = {
  client_id: 'client-abc',
  redirect_uris: ['https://app.example.com/callback'],
};

const refresh = (args: {
  rotation: ReturnType<typeof createRefreshRotation>;
  token: string;
}) => {
  return args.rotation.onRefreshToken({
    refreshToken: args.token,
    client,
    scopes: [],
  });
};

afterEach(() => {
  jest.useRealTimers();
});

describe('createRefreshRotation — families', () => {
  test('a token issued without a family starts one, and the refresh returns it', async () => {
    const rotation = createRefreshRotation({
      store: createMemoryRefreshTokenStore(),
    });
    const token = await rotation.issue({ client, subject: 'u', scopes: [] });

    const result = await refresh({ rotation, token });

    expect(result?.familyId).toEqual(expect.any(String));
  });

  test('a successor issued into the family keeps it', async () => {
    const rotation = createRefreshRotation({
      store: createMemoryRefreshTokenStore(),
    });
    const first = await rotation.issue({ client, subject: 'u', scopes: [] });
    const { familyId } = (await refresh({ rotation, token: first })) ?? {};
    const successor = await rotation.issue({
      client,
      subject: 'u',
      scopes: [],
      familyId,
    });

    expect((await refresh({ rotation, token: successor }))?.familyId).toBe(
      familyId
    );
  });

  test("with revokeOnReuse 'family', a reuse revokes the token's family and leaves the owner's other family alive", async () => {
    const rotation = createRefreshRotation({
      store: createMemoryRefreshTokenStore(),
      revokeOnReuse: 'family',
    });
    const reused = await rotation.issue({ client, subject: 'u', scopes: [] });
    const { familyId } = (await refresh({ rotation, token: reused })) ?? {};
    const sameFamily = await rotation.issue({
      client,
      subject: 'u',
      scopes: [],
      familyId,
    });
    const otherSession = await rotation.issue({
      client,
      subject: 'u',
      scopes: [],
    });

    expect(await refresh({ rotation, token: reused })).toBeUndefined();
    expect(await refresh({ rotation, token: sameFamily })).toBeUndefined();
    expect(await refresh({ rotation, token: otherSession })).toBeDefined();
  });

  test("revokeOnReuse 'family' is refused for a store without deleteByFamily", () => {
    const { deleteByFamily: _omitted, ...store } =
      createMemoryRefreshTokenStore();

    expect(() => {
      return createRefreshRotation({ store, revokeOnReuse: 'family' });
    }).toThrow(/deleteByFamily/);
  });

  test('a stored token without a family is revoked with its owner', async () => {
    const memory = createMemoryRefreshTokenStore();
    const store: RefreshTokenStore = {
      ...memory,
      save: ({ familyId: _dropped, ...token }) => {
        return memory.save(token);
      },
    };
    const rotation = createRefreshRotation({ store, revokeOnReuse: 'family' });
    const reused = await rotation.issue({ client, subject: 'u', scopes: [] });
    const sibling = await rotation.issue({ client, subject: 'u', scopes: [] });
    await refresh({ rotation, token: reused });

    expect(await refresh({ rotation, token: reused })).toBeUndefined();
    expect(await refresh({ rotation, token: sibling })).toBeUndefined();
  });
});

describe('createRefreshRotation — reuseGraceSeconds', () => {
  const setup = () => {
    const rotation = createRefreshRotation({
      store: createMemoryRefreshTokenStore(),
      revokeOnReuse: 'family',
      reuseGraceSeconds: 10,
    });
    return rotation;
  };

  test('a token re-presented within the window is approved again, in its family', async () => {
    jest.useFakeTimers({ now: 1_000_000 });
    const rotation = setup();
    const token = await rotation.issue({ client, subject: 'u', scopes: [] });
    const first = await refresh({ rotation, token });

    jest.setSystemTime(1_000_000 + 10_000);

    expect(await refresh({ rotation, token })).toEqual(first);
  });

  test('a token re-presented past the window revokes its family', async () => {
    jest.useFakeTimers({ now: 1_000_000 });
    const rotation = setup();
    const token = await rotation.issue({ client, subject: 'u', scopes: [] });
    const { familyId } = (await refresh({ rotation, token })) ?? {};
    const successor = await rotation.issue({
      client,
      subject: 'u',
      scopes: [],
      familyId,
    });

    jest.setSystemTime(1_000_000 + 10_001);

    expect(await refresh({ rotation, token })).toBeUndefined();
    expect(await refresh({ rotation, token: successor })).toBeUndefined();
  });

  test('the window counts from the first exchange, so re-presenting does not extend it', async () => {
    jest.useFakeTimers({ now: 1_000_000 });
    const rotation = setup();
    const token = await rotation.issue({ client, subject: 'u', scopes: [] });
    await refresh({ rotation, token });
    jest.setSystemTime(1_000_000 + 9_000);
    await refresh({ rotation, token });

    jest.setSystemTime(1_000_000 + 10_001);

    expect(await refresh({ rotation, token })).toBeUndefined();
  });

  test('concurrent refreshes inside the window all pass', async () => {
    const rotation = setup();
    const token = await rotation.issue({ client, subject: 'u', scopes: [] });

    const results = await Promise.all([
      refresh({ rotation, token }),
      refresh({ rotation, token }),
      refresh({ rotation, token }),
    ]);

    expect(
      results.every((result) => {
        return result !== undefined;
      })
    ).toBe(true);
  });

  test('a lost consume race inside the window is approved', async () => {
    const memory = createMemoryRefreshTokenStore();
    const store: RefreshTokenStore = {
      ...memory,
      consume: async (args) => {
        // Another call spends the token between this call's read and consume.
        await memory.consume(args);
        return false;
      },
    };
    const rotation = createRefreshRotation({
      store,
      revokeOnReuse: 'family',
      reuseGraceSeconds: 10,
    });
    const token = await rotation.issue({ client, subject: 'u', scopes: [] });

    expect(await refresh({ rotation, token })).toBeDefined();
  });

  test('a lost consume race with the window off is reuse', async () => {
    const memory = createMemoryRefreshTokenStore();
    const store: RefreshTokenStore = {
      ...memory,
      consume: async (args) => {
        await memory.consume(args);
        return false;
      },
    };
    const rotation = createRefreshRotation({ store });
    const token = await rotation.issue({ client, subject: 'u', scopes: [] });

    expect(await refresh({ rotation, token })).toBeUndefined();
  });

  test('a negative window is refused', () => {
    expect(() => {
      return createRefreshRotation({
        store: createMemoryRefreshTokenStore(),
        reuseGraceSeconds: -1,
      });
    }).toThrow(/reuseGraceSeconds/);
  });
});
