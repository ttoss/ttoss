import {
  MetadataError,
  type MetadataFilterOptions,
  parseMetadataFilter,
  readMetadataFilter,
} from 'src/index';

const refusal = (value: unknown, limits?: MetadataFilterOptions) => {
  try {
    readMetadataFilter(value, limits);
  } catch (error) {
    if (error instanceof MetadataError) {
      return { code: error.code, field: error.field };
    }
    throw error;
  }
  throw new Error('expected a refusal');
};

test('no filter is undefined, and an empty one passes everything', () => {
  expect(readMetadataFilter(undefined)).toBeUndefined();
  expect(readMetadataFilter(null)).toBeUndefined();
  expect(parseMetadataFilter(undefined)).toBeUndefined();
  expect(readMetadataFilter({})).toEqual({ kind: 'and', filters: [] });
});

test.each([
  ['Q1', { kind: 'eq', field: 'f', value: 'Q1' }],
  [null, { kind: 'eq', field: 'f', value: null }],
  [{ eq: 3 }, { kind: 'eq', field: 'f', value: 3 }],
  [{ neq: 3 }, { kind: 'not', filter: { kind: 'eq', field: 'f', value: 3 } }],
  [{ in: ['a', 1] }, { kind: 'in', field: 'f', values: ['a', 1] }],
  [
    { not_in: ['a'] },
    { kind: 'not', filter: { kind: 'in', field: 'f', values: ['a'] } },
  ],
  [{ prefix: '/r' }, { kind: 'prefix', field: 'f', value: '/r' }],
  [{ exists: false }, { kind: 'exists', field: 'f', value: false }],
  [{ gt: 1 }, { kind: 'range', field: 'f', operator: 'gt', value: 1 }],
])('reads the field test %j', (value, expected) => {
  expect(readMetadataFilter({ f: value })).toEqual(expected);
});

test('every operator on a field and every field must hold', () => {
  expect(readMetadataFilter({ a: { gte: 1, lt: 9 }, b: true })).toEqual({
    kind: 'and',
    filters: [
      {
        kind: 'and',
        filters: [
          { kind: 'range', field: 'a', operator: 'gte', value: 1 },
          { kind: 'range', field: 'a', operator: 'lt', value: 9 },
        ],
      },
      { kind: 'eq', field: 'b', value: true },
    ],
  });
});

test('combinators nest and sit beside fields', () => {
  expect(
    readMetadataFilter({
      a: 1,
      $or: [{ b: 2 }, { $not: { c: 3 } }],
      $and: [{ d: 4 }],
    })
  ).toEqual({
    kind: 'and',
    filters: [
      { kind: 'and', filters: [{ kind: 'eq', field: 'd', value: 4 }] },
      {
        kind: 'or',
        filters: [
          { kind: 'eq', field: 'b', value: 2 },
          { kind: 'not', filter: { kind: 'eq', field: 'c', value: 3 } },
        ],
      },
      { kind: 'eq', field: 'a', value: 1 },
    ],
  });
});

test('words the grammar uses are still field names', () => {
  expect(readMetadataFilter({ and: 1 })).toEqual({
    kind: 'eq',
    field: 'and',
    value: 1,
  });
  expect(readMetadataFilter({ $ref: 1 })).toEqual({
    kind: 'eq',
    field: '$ref',
    value: 1,
  });
});

test.each([
  ['x', 'not_an_object', undefined],
  [[], 'not_an_object', undefined],
  [{ f: ['a'] }, 'invalid_operand', 'f'],
  [{ f: undefined }, 'invalid_operand', 'f'],
  [{ f: Infinity }, 'invalid_operand', 'f'],
  [{ f: 'a\0' }, 'invalid_operand', 'f'],
  [{ f: {} }, 'empty_filter', 'f'],
  [{ f: { like: 'x' } }, 'unknown_operator', 'f'],
  [{ f: { toString: 'x' } }, 'unknown_operator', 'f'],
  [{ f: { in: [] } }, 'invalid_operand', 'f'],
  [{ f: { in: 'a' } }, 'invalid_operand', 'f'],
  [{ f: { in: [{}] } }, 'invalid_operand', 'f'],
  [{ f: { gt: true } }, 'invalid_operand', 'f'],
  [{ f: { prefix: 1 } }, 'invalid_operand', 'f'],
  [{ f: { prefix: '\0' } }, 'invalid_operand', 'f'],
  [{ f: { exists: 'yes' } }, 'invalid_operand', 'f'],
  [{ 'f\0': 1 }, 'invalid_value', 'f\0'],
  [{ $or: [] }, 'invalid_operand', undefined],
  [{ $and: { a: 1 } }, 'invalid_operand', undefined],
  [{ $or: [{ a: 1 }, {}] }, 'empty_filter', undefined],
  [{ $not: {} }, 'empty_filter', undefined],
  [{ $not: 1 }, 'not_an_object', undefined],
])('refuses %j as %s', (value, code, field) => {
  expect(refusal(value)).toEqual({ code, field });
});

test('limits depth', () => {
  const nested = { $not: { $not: { a: 1 } } };
  expect(readMetadataFilter(nested, { maxDepth: 2 })).toBeDefined();
  expect(refusal(nested, { maxDepth: 1 }).code).toBe('too_deep');
});

test('limits conditions, counting the values of a list', () => {
  const filter = { $or: [{ a: { not_in: [1, 2] } }, { b: 1 }] };
  expect(readMetadataFilter(filter, { maxConditions: 3 })).toBeDefined();
  expect(refusal(filter, { maxConditions: 2 }).code).toBe(
    'too_many_conditions'
  );
});

test('parses the filter from JSON text', () => {
  expect(parseMetadataFilter('{"a":3}')).toEqual({
    kind: 'eq',
    field: 'a',
    value: 3,
  });
  expect(() => {
    return parseMetadataFilter('{a:3}');
  }).toThrow(expect.objectContaining({ code: 'invalid_json' }));
});

test('a refusal names the request field and the filtered field', () => {
  expect(() => {
    return readMetadataFilter({ size: { exists: 'yes' } }, { name: 'data' });
  }).toThrow("data filter 'size': exists takes true or false");
  expect(() => {
    return readMetadataFilter([]);
  }).toThrow('metadata filter: must be an object of field filters');
  expect(() => {
    return parseMetadataFilter('{', { name: 'data' });
  }).toThrow('data filter: must be a JSON object');
});

test('only a refusal is reworded', () => {
  const hostile = new Proxy(
    {},
    {
      ownKeys: () => {
        throw new TypeError('hostile');
      },
    }
  );
  expect(() => {
    return readMetadataFilter(hostile);
  }).toThrow(TypeError);
});

test('the order keys are written in does not change what is read', () => {
  expect(readMetadataFilter({ b: 1, a: { lt: 9, gte: 1 } })).toEqual(
    readMetadataFilter({ a: { gte: 1, lt: 9 }, b: 1 })
  );
});
