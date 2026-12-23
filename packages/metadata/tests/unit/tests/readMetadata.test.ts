import { MetadataError, readMetadata } from 'src/index';

const refusal = (run: () => unknown) => {
  try {
    run();
  } catch (error) {
    if (error instanceof MetadataError) {
      return { code: error.code, field: error.field };
    }
    throw error;
  }
  throw new Error('expected a refusal');
};

test('returns the bag as it was written', () => {
  const bag = { author: 'Ana', revision: 2, tags: ['a', null], deep: { a: 1 } };
  expect(readMetadata(bag)).toBe(bag);
  expect(readMetadata({})).toEqual({});
});

test.each([null, undefined, 'x', 3, [], new Date()])(
  'refuses %p, which is not an object',
  (value) => {
    expect(
      refusal(() => {
        return readMetadata(value);
      })
    ).toEqual({ code: 'not_an_object', field: undefined });
  }
);

test.each([
  ['undefined', undefined],
  ['a sparse array', new Array(1)],
  ['a Date', new Date()],
  ['NaN', NaN],
  ['Infinity', Infinity],
  ['NUL text', 'a\0b'],
  ['an unpaired surrogate', '\uD800'],
  ['a nested key that cannot be stored', { 'a\0': 1 }],
])('refuses %s, naming the top-level field', (_name, value) => {
  expect(
    refusal(() => {
      return readMetadata({ ok: 1, bad: value });
    })
  ).toEqual({ code: 'invalid_value', field: 'bad' });
});

test('refuses a top-level key that cannot be stored', () => {
  expect(
    refusal(() => {
      return readMetadata({ 'a\0': 1 });
    }).code
  ).toBe('invalid_value');
});

test('limits the size in UTF-8 bytes', () => {
  // {"a":"é"} is 10 bytes.
  expect(readMetadata({ a: 'é' }, { maxBytes: 10 })).toEqual({ a: 'é' });
  expect(
    refusal(() => {
      return readMetadata({ a: 'é' }, { maxBytes: 9 });
    }).code
  ).toBe('too_large');
});

test('limits the nesting, and so refuses a cycle', () => {
  expect(readMetadata({ a: { b: 1 } }, { maxDepth: 2 })).toBeDefined();
  expect(
    refusal(() => {
      return readMetadata({ a: { b: [] } }, { maxDepth: 2 });
    })
  ).toEqual({ code: 'too_deep', field: 'a' });
  const cycle: Record<string, unknown> = {};
  cycle.self = cycle;
  expect(
    refusal(() => {
      return readMetadata(cycle);
    }).code
  ).toBe('too_deep');
});
