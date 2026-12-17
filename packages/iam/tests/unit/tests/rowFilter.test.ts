import {
  ALL,
  and,
  createIam,
  matchesRow,
  matchRows,
  NONE,
  not,
  or,
  pathSegmentError,
  type RowFilter,
} from 'src/index';

const id: RowFilter = { kind: 'id', field: 'id', glob: 'a*' };
const path: RowFilter = { kind: 'path', regex: '^/docs(/|$)' };

describe('constructors', () => {
  test('and absorbs none, drops all and flattens', () => {
    expect(and([])).toBe(ALL);
    expect(and([id, NONE])).toBe(NONE);
    expect(and([ALL, id])).toBe(id);
    expect(and([and([id, path]), id])).toEqual({
      kind: 'and',
      filters: [id, path, id],
    });
  });

  test('or absorbs all, drops none and flattens', () => {
    expect(or([])).toBe(NONE);
    expect(or([id, ALL])).toBe(ALL);
    expect(or([NONE, id])).toBe(id);
    expect(or([or([id, path]), id])).toEqual({
      kind: 'or',
      filters: [id, path, id],
    });
  });

  test('not folds constants and double negation', () => {
    expect(not(ALL)).toBe(NONE);
    expect(not(NONE)).toBe(ALL);
    expect(not(not(id))).toBe(id);
    expect(not(id)).toEqual({ kind: 'not', filter: id });
  });
});

describe('matchesRow', () => {
  test.each([
    [ALL, { id: 'x' }, true],
    [NONE, { id: 'x' }, false],
    [id, { id: 'abc' }, true],
    [id, { id: 'b' }, false],
    [{ kind: 'id', field: 'parentId', glob: 'p?' }, { id: 'x' }, false],
    [
      { kind: 'id', field: 'parentId', glob: 'p?' },
      { id: 'x', parentId: 'p1' },
      true,
    ],
    [path, { id: 'x', path: '/docs/a' }, true],
    [path, { id: 'x', path: '/doc' }, false],
    [path, { id: 'x', path: null }, false],
    [not(path), { id: 'x' }, true],
    [or([id, path]), { id: 'x', path: '/docs' }, true],
    [or([id, path]), { id: 'x' }, false],
    [and([id, path]), { id: 'a', path: '/docs' }, true],
    [
      { kind: 'tagEquals', source: 'row', key: 'team', value: 'red' },
      { id: 'x', tags: { team: 'red' } },
      true,
    ],
    [
      { kind: 'tagEquals', source: 'parent', key: 'team', value: 'red' },
      { id: 'x', tags: { team: 'red' }, parentTags: null },
      false,
    ],
    [
      { kind: 'tagLike', source: 'row', key: 'constructor', pattern: '?*' },
      { id: 'x', tags: {} },
      false,
    ],
    [
      { kind: 'tagLike', source: 'row', key: 'team', pattern: '*' },
      { id: 'x', tags: null },
      true,
    ],
    [
      { kind: 'tagEquals', source: 'rowSystem', key: 'team', value: 'red' },
      { id: 'x', systemTags: { team: 'red' } },
      true,
    ],
    [
      { kind: 'tagEquals', source: 'rowSystem', key: 'team', value: 'red' },
      { id: 'x', tags: { team: 'red' }, systemTags: {} },
      false,
    ],
    [
      { kind: 'tagEquals', source: 'parentSystem', key: 'team', value: 'red' },
      { id: 'x', parentTags: { team: 'red' }, parentSystemTags: null },
      false,
    ],
    [
      { kind: 'tagLike', source: 'parentSystem', key: 'team', pattern: 're*' },
      { id: 'x', parentSystemTags: { team: 'red' } },
      true,
    ],
  ] as [RowFilter, Parameters<typeof matchesRow>[0]['row'], boolean][])(
    '%j on %j is %s',
    (filter, row, expected) => {
      expect(matchesRow({ filter, row })).toBe(expected);
    }
  );
});

describe('row patterns', () => {
  const { names } = createIam({
    prefix: 'srn:',
    pathAliasRootType: 'project',
    modules: [],
  });
  const scope = {
    root: { type: 'project', id: 'p' },
    resourceType: 'file',
    hasPath: true,
  };

  test('a path segment that spells no character names no path', () => {
    expect(
      pathSegmentError({ names, pattern: 'srn:project/p/path/%41' })
    ).toContain("spells '%41'");
    expect(
      pathSegmentError({ names, pattern: 'srn:project/p/path/**/a' })
    ).toBeNull();
    expect(pathSegmentError({ names, pattern: '*' })).toBeNull();
    expect(pathSegmentError({ names, pattern: 'bad' })).toBeNull();
    expect(
      matchRows({ names, pattern: 'srn:project/p/path/%41', scope })
    ).toEqual([]);
  });

  test('without an alias root, a path pattern reaches no row', () => {
    const plain = createIam({ prefix: 'srn:', modules: [] }).names;
    expect(
      matchRows({ names: plain, pattern: 'srn:project/p/path/a', scope })
    ).toEqual([]);
  });
});
