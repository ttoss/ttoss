import {
  createResourceNames,
  decodeNameUnit,
  decodePathSegment,
  encodePathSegment,
  globCovers,
  globOverlaps,
  isNameId,
  isTypeName,
  matchGlob,
  matchNameSegment,
  splitPatternSegment,
} from 'src/index';

import { PATTERN_CASES } from '../fixtures/patternCases';

const names = createResourceNames({
  prefix: 'srn:',
  pathAliasRootType: 'project',
});

describe('names.buildName', () => {
  test('joins the containment chain root first', () => {
    expect(
      names.buildName({
        steps: [
          { type: 'project', id: 'prj_a' },
          { type: 'memory_store', id: 'mst_1' },
          { type: 'memory', id: 'mem_1' },
        ],
      })
    ).toBe('srn:project/prj_a/memory_store/mst_1/memory/mem_1');
  });

  test('a type alone ends a name', () => {
    expect(
      names.buildName({
        steps: [{ type: 'project', id: 'prj_a' }, { type: 'agent' }],
      })
    ).toBe('srn:project/prj_a/agent');
  });

  test.each([
    [
      [{ type: 'project' }, { type: 'agent', id: 'agt_1' }],
      'only the last step',
    ],
    [[{ type: 'Project', id: 'prj_a' }], 'must match'],
    [[{ type: 'project', id: 'a/b' }], 'must match'],
    [[{ type: 'project', id: '..' }], 'is not an id'],
    [[{ type: 'project', id: 'prj_a' }, { type: 'path' }], 'reserved'],
    [[], 'at least one step'],
  ])('refuses %j', (steps, message) => {
    expect(() => {
      return names.buildName({ steps });
    }).toThrow(message);
  });

  test('a product qualifies its type', () => {
    expect(
      names.buildName({
        steps: [
          { type: 'project', id: 'p' },
          { type: 'devanity.report', id: 'r1' },
        ],
      })
    ).toBe('srn:project/p/devanity.report/r1');
  });

  test("a collection's parent id `*` names it across every parent", () => {
    const name = 'srn:project/p/workflow/*/task';
    expect(
      names.buildName({
        steps: [
          { type: 'project', id: 'p' },
          { type: 'workflow', id: '*' },
          { type: 'task' },
        ],
      })
    ).toBe(name);
    expect(names.parseName(name).ok).toBe(true);
  });

  test.each([
    'srn:project/p/workflow/*/task/t1',
    'srn:project/*/agent',
    'srn:project/p/workflow/*',
    'srn:project/p/workflow/w*/task',
  ])('refuses `*` as any other id: %s', (name) => {
    expect(names.parseName(name).ok).toBe(false);
  });
});

describe('names.parseName', () => {
  test('round-trips a name', () => {
    const name = 'srn:project/prj_a/workflow/wfl_1/task/tsk_1';
    const parsed = names.parseName(name);
    expect(parsed).toEqual({
      ok: true,
      value: {
        kind: 'name',
        steps: [
          { type: 'project', id: 'prj_a' },
          { type: 'workflow', id: 'wfl_1' },
          { type: 'task', id: 'tsk_1' },
        ],
      },
    });
    if (parsed.ok) {
      expect(
        names.buildName({
          steps: parsed.value.kind === 'name' ? parsed.value.steps : [],
        })
      ).toBe(name);
      expect(names.leafType(parsed.value)).toBe('task');
    }
  });

  test('parses a path alias with decoded segments', () => {
    const parsed = names.parseName('srn:project/prj_a/path/docs/a%20b.md');
    expect(parsed).toEqual({
      ok: true,
      value: {
        kind: 'alias',
        rootId: 'prj_a',
        segments: ['docs', 'a b.md'],
      },
    });
    if (parsed.ok) expect(names.leafType(parsed.value)).toBe('path');
  });

  test.each([
    'project/prj_a',
    'srn:',
    'srn:project/prj_a/path',
    'srn:project/prj_a/path/a%2ab',
    'srn:project/prj_a/path/a%2',
    'srn:project/prj_a/path/..',
    'srn:project/prj_a/path/a b',
    'srn:project/a*b',
    'srn:project//agent',
    'srn:project/a?b/path/x',
  ])('refuses %s', (value) => {
    expect(names.parseName(value).ok).toBe(false);
  });
});

describe('path segments', () => {
  test.each([
    ['a b', 'a%20b'],
    ['*?', '%2A%3F'],
    ['a/b', 'a%2Fb'],
    ['ç', '%C3%A7'],
    ['report-1.md', 'report-1.md'],
  ])('encodes %s as %s and back', (raw, encoded) => {
    expect(encodePathSegment(raw)).toBe(encoded);
    expect(decodePathSegment(encoded)).toBe(raw);
  });

  test.each(['', '.', '..'])('refuses to encode %j', (raw) => {
    expect(() => {
      return encodePathSegment(raw);
    }).toThrow('is not a path segment');
  });

  test.each(['a%2fb', 'a%2', '%', 'a%2E', '%2E%2E', '%FF'])(
    'refuses non-canonical %s',
    (encoded) => {
      expect(decodePathSegment(encoded)).toBeNull();
    }
  );

  test('builds an alias', () => {
    expect(
      names.buildPathAlias({ rootId: 'prj_a', segments: ['docs', 'a b'] })
    ).toBe('srn:project/prj_a/path/docs/a%20b');
    expect(() => {
      return names.buildPathAlias({ rootId: 'prj_a', segments: [] });
    }).toThrow();
    expect(() => {
      return names.buildPathAlias({ rootId: 'a/b', segments: ['x'] });
    }).toThrow();
  });
});

describe('names.ancestors', () => {
  test('lists every node, itself first', () => {
    expect(names.ancestors('srn:project/prj_a/agent/agt_1')).toEqual([
      'srn:project/prj_a/agent/agt_1',
      'srn:project/prj_a/agent',
      'srn:project/prj_a',
      'srn:project',
    ]);
  });
});

describe('the pattern table', () => {
  test.each(PATTERN_CASES)(
    '$pattern on $name is $matches',
    ({ pattern, name, matches }) => {
      expect(names.matchPattern({ pattern, name })).toBe(matches);
      if (names.patternError(pattern) === null) {
        expect(names.patternCovers({ outer: pattern, inner: name })).toBe(
          matches
        );
      }
    }
  );

  test('every ancestor a pattern matches reaches the name', () => {
    for (const { pattern, name, matches } of PATTERN_CASES) {
      const viaAncestor = names.ancestors(name).some((ancestor) => {
        return (
          names.patternError(pattern) === null &&
          names.patternCovers({ outer: pattern, inner: ancestor })
        );
      });
      expect(viaAncestor).toBe(matches);
    }
  });

  test('a stored row filtered by the pattern regex answers every case alike', () => {
    for (const { pattern, name, matches } of PATTERN_CASES) {
      if (names.patternError(pattern) !== null) continue;
      const regex = new RegExp(names.patternRegex({ pattern }));
      expect({ pattern, name, matches: regex.test(name) }).toEqual({
        pattern,
        name,
        matches,
      });
    }
  });
});

describe('names.patternRegex', () => {
  test.each([
    // A `%XX` unit is one character to `?` and never splits under `*`.
    ['srn:project/p/path/a?b', 'srn:project/p/path/a%20b', true],
    ['srn:project/p/path/*A41', 'srn:project/p/path/x%2A41', false],
    ['srn:project/p/path/x%2A*', 'srn:project/p/path/x%2A41', true],
    // Regex metacharacters in a pattern are literals.
    ['srn:project/p/path/a.b', 'srn:project/p/path/aXb', false],
    ['srn:project/p/path/a.b', 'srn:project/p/path/a.b', true],
    // `**` spans whole segments only, anywhere but the end.
    ['srn:**/secret/*', 'srn:project/p/secret/sec_1', true],
    ['srn:project/**/memory/*', 'srn:project/p/memory_store/m/memory/x', true],
    ['srn:project/**/memory/*', 'srn:project/p/memory_store/m', false],
    [
      'srn:project/p/memory_store/mst_a',
      'srn:project/p/memory_store/mst_ab',
      false,
    ],
  ])('%s on %s is %s', (pattern, name, matches) => {
    expect(names.matchPattern({ pattern, name })).toBe(matches);
    expect(new RegExp(names.patternRegex({ pattern })).test(name)).toBe(
      matches
    );
  });

  test('agrees with the matcher on every small pattern and name', () => {
    const patternSegments = ['a', 'ab', '*', 'a?', '*b', '**', '%2A', 'a*%2A'];
    const nameSegments = ['a', 'ab', 'b', '%2A', 'a%2A', 'a%2Ab'];
    const pairsOf = (items: string[]) => {
      return items.flatMap((x) => {
        return [
          [x],
          ...items.map((y) => {
            return [x, y];
          }),
        ];
      });
    };
    for (const p of pairsOf(patternSegments)) {
      const pattern = `srn:${p.join('/')}`;
      if (names.patternError(pattern) !== null) continue;
      const regex = new RegExp(names.patternRegex({ pattern }));
      for (const n of [...pairsOf(nameSegments), ['a', 'b', 'ab']]) {
        const name = `srn:${n.join('/')}`;
        expect([pattern, name, regex.test(name)]).toEqual([
          pattern,
          name,
          names.matchPattern({ pattern, name }),
        ]);
      }
    }
  });

  test('`*` reaches every name and nothing else', () => {
    const regex = new RegExp(names.patternRegex({ pattern: '*' }));
    expect(regex.test('srn:user/usr_1')).toBe(true);
    expect(regex.test('soat:p:secret:s')).toBe(false);
  });
});

describe('names.isPathAliasPattern', () => {
  test.each([
    ['srn:project/p/path/docs/*', true],
    ['srn:project/*/path/docs', true],
    ['srn:**/path/docs', true],
    ['srn:project/p/*/docs', false],
    ['srn:project/p/secret/*', false],
    ['srn:project/p', false],
    ['*', false],
  ])('%s is %s', (pattern, alias) => {
    expect(names.isPathAliasPattern({ pattern })).toBe(alias);
  });
});

describe('names.patternError', () => {
  test.each([
    ['*', null],
    ['srn:project/*/agent/*', null],
    ['srn:**/agent', null],
    ['srn:project/**', 'never the last'],
    ['srn:project/a**', 'whole segment'],
    ['srn:project//x', 'never empty'],
    ['srn:project/../x', 'refused'],
    ['srn:project/a%2', 'two uppercase hex'],
    ['srn:project/a%2a', 'two uppercase hex'],
    ['agent/*', "starts with 'srn:'"],
    ['srn:project/prj_a/Agent', "type 'Agent'"],
    ['srn:**/Agent/*', "type 'Agent'"],
    ['srn:project/prj_a/path/Docs', null],
  ])('%s', (pattern, message) => {
    const error = names.patternError(pattern);
    if (message === null) expect(error).toBeNull();
    else expect(error).toContain(message);
  });
});

describe('names.patternCovers', () => {
  test.each([
    ['srn:project/prj_a', 'srn:project/prj_a/agent/*', true],
    ['srn:project/*/agent', 'srn:project/prj_a/agent/agt_?', true],
    ['srn:project/**/agent', 'srn:project/prj_a/agent', true],
    ['srn:project/prj_a/agent/*', 'srn:project/prj_a', false],
    ['srn:project/prj_a/agent/agt_?', 'srn:project/prj_a/agent/*', false],
    ['srn:project/*/agent', 'srn:**/agent', false],
    ['srn:project/prj_a', '*', false],
    ['*', 'srn:project/prj_a', true],
  ])('%s covers %s: %s', (outer, inner, covers) => {
    expect(names.patternCovers({ outer, inner })).toBe(covers);
  });

  test('refuses a malformed pattern', () => {
    expect(() => {
      return names.patternCovers({ outer: 'srn:a/**', inner: 'srn:a' });
    }).toThrow();
  });
});

describe('names.patternsOverlap', () => {
  test.each([
    ['srn:project/prj_a', 'srn:project/*/agent/agt_1', true],
    ['srn:project/prj_a/agent/*', 'srn:project/prj_b', false],
    ['srn:project/*/tool', 'srn:project/prj_a/agent', false],
    ['srn:**/memory', 'srn:project/prj_a/memory_store/*/memory/mem_1', true],
    ['srn:project/prj_a/agent', 'srn:**/agent', true],
    ['srn:project/prj_?', 'srn:project/*b', true],
    ['srn:project/prj_a?', 'srn:project/prj_a', false],
    ['srn:**/memory/*', 'srn:project/prj_a/path/memory/*', false],
    ['srn:project/*/*/memory', 'srn:project/prj_a/path/memory', false],
    ['*', 'srn:project/prj_a', true],
    ['srn:project/prj_a', '*', true],
  ])('%s and %s: %s', (a, b, overlap) => {
    expect(names.patternsOverlap({ a, b })).toBe(overlap);
  });
});

describe('matchGlob', () => {
  test.each([
    ['*', 'agents:GetAgent', true],
    ['agents:*', 'agents:GetAgent', true],
    ['agents:Get?gent', 'agents:GetAgent', true],
    ['agents:*', 'tools:CallTool', false],
    ['srn:*', 'srn:project/prj_a/agent/agt_1', true],
    ['a?', 'abc', false],
  ])('%s on %s is %s', (pattern, value, matches) => {
    expect(matchGlob({ pattern, value })).toBe(matches);
  });
});

describe('createResourceNames', () => {
  test.each(['srn', 'SRN:', 'a-b:', ''])('refuses prefix %j', (prefix) => {
    expect(() => {
      return createResourceNames({ prefix });
    }).toThrow('must match');
  });

  test.each(['path', 'Project', 'a.b'])(
    'refuses %j as an alias root',
    (root) => {
      expect(() => {
        return createResourceNames({ prefix: 'srn:', pathAliasRootType: root });
      }).toThrow('cannot root a path alias');
    }
  );

  test('another prefix names, matches and filters alike', () => {
    const trn = createResourceNames({ prefix: 'trn:' });
    const name = trn.buildName({
      steps: [
        { type: 'account', id: 'a1' },
        { type: 'invoice', id: 'i1' },
      ],
    });
    expect(name).toBe('trn:account/a1/invoice/i1');
    expect(trn.matchPattern({ pattern: 'trn:account/a1', name })).toBe(true);
    expect(trn.matchPattern({ pattern: 'srn:account/a1', name })).toBe(false);
    expect(trn.parseName('srn:account/a1').ok).toBe(false);
    expect(trn.patternError('srn:account/a1')).toContain("'trn:'");
    expect(new RegExp(trn.patternRegex({ pattern: '*' })).test(name)).toBe(
      true
    );
    expect(
      new RegExp(trn.patternRegex({ pattern: 'trn:account/*/invoice' })).test(
        name
      )
    ).toBe(true);
  });

  test('without an alias root, `path` is only a reserved type', () => {
    const plain = createResourceNames({ prefix: 'srn:' });
    expect(plain.parseName('srn:project/p/path/a').ok).toBe(false);
    expect(() => {
      return plain.buildPathAlias({ rootId: 'p', segments: ['a'] });
    }).toThrow('no path aliases');
  });

  test('reads a pattern by kind', () => {
    expect(names.patternKinds('srn:project/p/path/**/a')).toEqual([
      'type',
      'id',
      'path',
      'data',
      'data',
    ]);
    expect(names.patternTypes('srn:project/*/agent')).toEqual([
      'project',
      'agent',
    ]);
    expect(names.patternTypes('srn:bad//x')).toEqual([]);
    expect(names.patternTypes('*')).toEqual([]);
    expect(() => {
      return names.splitPattern('srn:a//b');
    }).toThrow('never empty');
  });
});

describe('segments and units', () => {
  test('splits and matches one segment', () => {
    expect(splitPatternSegment('a*%20?')).toEqual(['a', '*', '%20', '?']);
    expect(matchNameSegment({ pattern: 'a*', segment: 'a%20b' })).toBe(true);
    expect(matchNameSegment({ pattern: 'a?', segment: 'a%C3%A7' })).toBe(true);
  });

  test.each([
    ['a', 'a'],
    ['%20', ' '],
    ['%2F', null],
    ['%zz', null],
    ['/', null],
  ])('decodes unit %s', (unit, raw) => {
    expect(decodeNameUnit(unit)).toBe(raw);
  });

  test('tells type names and ids', () => {
    expect(isTypeName({ value: 'devanity.report', qualified: true })).toBe(
      true
    );
    expect(isTypeName({ value: 'devanity.report', qualified: false })).toBe(
      false
    );
    expect(isTypeName({ value: 1, qualified: true })).toBe(false);
    expect(isNameId('prj_1')).toBe(true);
    expect(isNameId('..')).toBe(false);
  });

  test('refuses a percent sequence that is not UTF-8', () => {
    expect(decodePathSegment('%C3')).toBeNull();
  });
});

describe('globCovers and globOverlaps', () => {
  test.each([
    ['tasks:*', 'tasks:Get*', true],
    ['tasks:Get*', 'tasks:*', false],
    ['tasks:Get?', 'tasks:GetX', true],
    ['*', 'anything', true],
  ])('%s covers %s: %s', (outer, inner, expected) => {
    expect(globCovers({ outer, inner })).toBe(expected);
  });

  test.each([
    ['tasks:Get*', 'tasks:*Task', true],
    ['tasks:Get*', 'agents:*', false],
    ['a?', '*b', true],
  ])('%s overlaps %s: %s', (a, b, expected) => {
    expect(globOverlaps({ a, b })).toBe(expected);
  });
});
