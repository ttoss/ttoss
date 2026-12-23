import { matchesMetadataFilter, readMetadataFilter } from 'src/index';

const matches = (filter: unknown, metadata: unknown) => {
  return matchesMetadataFilter({
    filter: readMetadataFilter(filter),
    metadata,
  });
};

test.each([
  [undefined, { a: 1 }, true],
  [{}, null, true],
  [{ a: 1 }, { a: 1 }, true],
  [{ a: 1 }, { a: '1' }, false],
  [{ a: null }, { a: null }, true],
  [{ a: null }, {}, false],
  [{ a: 'x' }, { a: ['x'] }, false],
  [{ a: { neq: 1 } }, { a: 2 }, true],
  [{ a: { neq: 1 } }, {}, true],
  [{ a: { in: [1, 2] } }, { a: 2 }, true],
  [{ a: { not_in: [1, 2] } }, { a: 2 }, false],
  [{ a: { gt: 1 } }, { a: 1 }, false],
  [{ a: { gte: 1 } }, { a: 1 }, true],
  [{ a: { lt: 1 } }, { a: 1 }, false],
  [{ a: { lte: 1 } }, { a: 1 }, true],
  [{ a: { lt: 9 } }, { a: '1' }, false],
  [{ a: { gte: '2026-01' } }, { a: '2026-02-01' }, true],
  [{ a: { gt: 'ab' } }, { a: 'ab' }, false],
  // Code points, not UTF-16 units.
  [{ a: { gt: '\uFFFD' } }, { a: '😀' }, true],
  [{ a: { prefix: '/r' } }, { a: '/r/x' }, true],
  [{ a: { prefix: '1' } }, { a: 12 }, false],
  [{ a: { exists: true } }, { a: null }, true],
  [{ a: { exists: false } }, 'not a bag', true],
  [{ toString: { exists: true } }, {}, false],
  [{ $or: [{ a: 1 }, { b: 1 }] }, { b: 1 }, true],
  [{ $or: [{ a: 1 }, { b: 1 }] }, { b: 2 }, false],
  [{ $not: { a: { gt: 1 } } }, {}, true],
])('%j on %j is %s', (filter, metadata, expected) => {
  expect(matches(filter, metadata)).toBe(expected);
});
