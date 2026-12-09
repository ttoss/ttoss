import {
  BASE62_ALPHABET,
  createPublicId,
  DEFAULT_PUBLIC_ID_LENGTH,
  isPublicId,
  PUBLIC_ID_ALPHABET,
  publicIdPattern,
} from 'src/index';

test('creates an id with the prefix and the default length', () => {
  const id = createPublicId({ prefix: 'task' });

  expect(id).toMatch(/^task_[0-9a-z]{10}$/);
  expect(id.length).toBe('task_'.length + DEFAULT_PUBLIC_ID_LENGTH);
});

test('creates an id with a custom length', () => {
  expect(createPublicId({ prefix: 'ak', length: 16 })).toMatch(
    /^ak_[0-9a-z]{16}$/
  );
});

test('uses only the Crockford alphabet', () => {
  const suffixes = Array.from({ length: 200 }, () => {
    return createPublicId({ prefix: 'user' }).slice('user_'.length);
  }).join('');

  for (const character of suffixes) {
    expect(PUBLIC_ID_ALPHABET).toContain(character);
  }

  expect(suffixes).not.toMatch(/[ilou]/);
});

test('creates distinct ids', () => {
  const ids = new Set(
    Array.from({ length: 1000 }, () => {
      return createPublicId({ prefix: 'proj' });
    })
  );

  expect(ids.size).toBe(1000);
});

test('the alphabet has 32 distinct characters, so byte % 32 is unbiased', () => {
  expect(new Set(PUBLIC_ID_ALPHABET).size).toBe(32);
  expect(256 % PUBLIC_ID_ALPHABET.length).toBe(0);
});

test('the pattern matches its own prefix and nothing else', () => {
  const pattern = publicIdPattern({ prefix: 'task' });

  expect(pattern.test(createPublicId({ prefix: 'task' }))).toBe(true);
  expect(pattern.test(createPublicId({ prefix: 'proj' }))).toBe(false);
  expect(pattern.test('task_x7kp2mq4v')).toBe(false);
  expect(pattern.test('task_x7kp2mq4vbb')).toBe(false);
  expect(pattern.test('task_X7KP2MQ4VB')).toBe(false);
  expect(pattern.test('task_i7kp2mq4vb')).toBe(false);
  expect(pattern.test(' task_x7kp2mq4vb')).toBe(false);
});

test('isPublicId honours the prefix and length', () => {
  expect(isPublicId({ value: 'task_x7kp2mq4vb', prefix: 'task' })).toBe(true);
  expect(isPublicId({ value: 'task_x7kp2mq4vb', prefix: 'proj' })).toBe(false);
  expect(isPublicId({ value: 'ak_x7kp', prefix: 'ak', length: 4 })).toBe(true);
});

test.each(['', 'Task', '1task', 'ta-sk', '_task', 'task_', 'ta__sk', 'task.*'])(
  'refuses the prefix %p',
  (prefix) => {
    expect(() => {
      return createPublicId({ prefix });
    }).toThrow(TypeError);
    expect(() => {
      return publicIdPattern({ prefix });
    }).toThrow(TypeError);
  }
);

test.each([0, -1, 1.5, Number.NaN])('refuses the length %p', (length) => {
  expect(() => {
    return createPublicId({ prefix: 'task', length });
  }).toThrow(TypeError);
});

test('a prefix may hold an inner underscore, as `doc_ver`', () => {
  const id = createPublicId({ prefix: 'doc_ver' });
  expect(id).toMatch(/^doc_ver_[0-9a-z]{10}$/);
  expect(isPublicId({ value: id, prefix: 'doc_ver' })).toBe(true);
  expect(isPublicId({ value: id, prefix: 'doc' })).toBe(false);
});

describe('a custom alphabet', () => {
  test('base62 at 16 characters spells the ids an existing system already holds', () => {
    const options = { prefix: 'file', alphabet: BASE62_ALPHABET, length: 16 };
    const id = createPublicId(options);
    expect(id).toMatch(/^file_[0-9A-Za-z]{16}$/);
    expect(isPublicId({ value: 'file_V1StGXR8Z5jdHi6B', ...options })).toBe(
      true
    );
    expect(isPublicId({ value: 'file_V1StGXR8Z5jdHi6', ...options })).toBe(
      false
    );
    expect(isPublicId({ value: 'file_V1StGXR8Z5jdHi6-', ...options })).toBe(
      false
    );
  });

  test('every character of the alphabet is drawn, and nothing else', () => {
    const alphabet = 'abc';
    const drawn = new Set(
      Array.from({ length: 300 }, () => {
        return createPublicId({ prefix: 'x', alphabet, length: 4 }).slice(2);
      }).join('')
    );
    expect([...drawn].sort()).toEqual(['a', 'b', 'c']);
  });

  test('a size that does not divide 256 stays unbiased by rejection', () => {
    // 62 * 4 = 248: bytes 248..255 would favour the first 8 characters.
    const counts = new Map<string, number>();
    const suffixes = Array.from({ length: 4000 }, () => {
      return createPublicId({
        prefix: 'x',
        alphabet: BASE62_ALPHABET,
        length: 16,
      }).slice(2);
    }).join('');
    for (const character of suffixes) {
      counts.set(character, (counts.get(character) ?? 0) + 1);
    }
    const expected = suffixes.length / 62;
    const first8 = [...BASE62_ALPHABET.slice(0, 8)].reduce((sum, c) => {
      return sum + (counts.get(c) ?? 0);
    }, 0);
    // Without rejection each of the first 8 is drawn ~21% above uniform.
    expect(first8 / 8 / expected).toBeLessThan(1.1);
  });

  test('regex metacharacters in the alphabet match only themselves', () => {
    const options = { prefix: 'x', alphabet: '-]^\\', length: 3 };
    expect(isPublicId({ value: 'x_-]^', ...options })).toBe(true);
    expect(isPublicId({ value: 'x_abc', ...options })).toBe(false);
  });

  test.each(['', 'a', 'aab', 'x'.repeat(257)])(
    'refuses the alphabet %p',
    (alphabet) => {
      expect(() => {
        return createPublicId({ prefix: 'task', alphabet });
      }).toThrow(TypeError);
      expect(() => {
        return publicIdPattern({ prefix: 'task', alphabet });
      }).toThrow(TypeError);
    }
  );

  test('BASE62_ALPHABET has 62 distinct characters', () => {
    expect(new Set(BASE62_ALPHABET).size).toBe(62);
  });
});
