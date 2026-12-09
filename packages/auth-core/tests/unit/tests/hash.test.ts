import {
  comparePassword,
  hashPassword,
  needsRehash,
  safeEqual,
  sha256Base64Url,
  sha256Hex,
} from 'src/hash';

test('it should hash and compare password', async () => {
  const password = 'password12345678';
  // Lower iterations to keep the test fast.
  const hash = await hashPassword({ password, iterations: 1000 });
  const isMatch = await comparePassword({ password, storedHash: hash });
  expect(isMatch).toBe(true);
  expect(hash).not.toBe(password);
  expect(hash.startsWith('pbkdf2-sha256$1000$')).toBe(true);
});

test('it should not match different passwords', async () => {
  const hash = await hashPassword({
    password: 'password123',
    iterations: 1000,
  });
  const isMatch = await comparePassword({
    password: 'wrongPassword',
    storedHash: hash,
  });
  expect(isMatch).toBe(false);
});

test('should match known hash', async () => {
  const knownHash =
    'b8296cd24c275e87525626c90eceeab7:2b1ababeac3e34cc5f9bdb97d17007cfb783ce12fbd0148875ddcdeffd74d88b2dd167050e8f528683e0d73ea63e16ea90a1155503ea5956de7769b2c5d223fa';
  const isMatch = await comparePassword({
    password: 'password12345678',
    storedHash: knownHash,
  });
  expect(isMatch).toBe(true);
});

test('it should reject malformed stored hashes', async () => {
  expect(
    await comparePassword({
      password: 'password',
      storedHash: 'not-a-valid-hash',
    })
  ).toBe(false);
  expect(
    await comparePassword({
      password: 'password',
      storedHash: 'pbkdf2-sha256$abc$x$y',
    })
  ).toBe(false);
});

test('needsRehash should flag legacy and low-iteration hashes', async () => {
  const legacyHash =
    'b8296cd24c275e87525626c90eceeab7:2b1ababeac3e34cc5f9bdb97d17007cfb783ce12fbd0148875ddcdeffd74d88b2dd167050e8f528683e0d73ea63e16ea90a1155503ea5956de7769b2c5d223fa';
  expect(needsRehash(legacyHash)).toBe(true);

  const lowIterations = await hashPassword({
    password: 'password',
    iterations: 1000,
  });
  expect(needsRehash(lowIterations)).toBe(true);

  const current = await hashPassword({ password: 'password' });
  expect(needsRehash(current)).toBe(false);
});

test('sha256Hex and sha256Base64Url encode the same digest', () => {
  expect(sha256Hex('abc')).toBe(
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
  );
  expect(sha256Base64Url('abc')).toBe(
    'ungWv48Bz-pBQUDeXa4iI7ADYaOWF3qctBD_YfIAFa0'
  );
});

test.each([
  ['equal strings', 'secret', 'secret', true],
  ['different strings of one length', 'secret', 'sEcret', false],
  ['different lengths', 'secret', 'secret!', false],
  ['an absent presented value', 'secret', undefined, false],
])('safeEqual: %s', (_, expected, presented, result) => {
  expect(safeEqual({ expected, presented })).toBe(result);
});
