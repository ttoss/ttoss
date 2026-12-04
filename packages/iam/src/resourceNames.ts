import {
  memoizedWalk,
  units,
  unitsCover,
  unitsMatch,
  unitsOverlap,
} from './glob';
import {
  ANY_SEGMENTS,
  continues,
  decodePathSegment,
  elementSource,
  encodePathSegment,
  escapeRegex,
  fail,
  idError,
  kindsOf,
  literalTypes,
  type NameResult,
  type NameStep,
  type ParsedName,
  PATH_TYPE,
  PREFIX,
  type Segment,
  type SegmentKind,
  segmentShapeError,
  segmentUnits,
  stepsError,
  stepsSource,
  TYPE,
  UNQUALIFIED_TYPE,
} from './nameSyntax';

export {
  ANY_PARENT_ID,
  decodeNameUnit,
  decodePathSegment,
  encodePathSegment,
  isNameId,
  isTypeName,
  matchNameSegment,
  type NameResult,
  type NameStep,
  type ParsedName,
  PATH_TYPE,
  type SegmentKind,
  splitPatternSegment,
} from './nameSyntax';

export type ResourceNamesConfig = {
  /** What every name starts with, such as `srn:` or `trn:`. */
  prefix: string;
  /**
   * The root type whose names carry a path alias
   * (`<prefix><root>/<id>/path/...`); omit for no aliases.
   */
  pathAliasRootType?: string;
};

type Grammar = {
  prefix: string;
  pathAliasRootType?: string;
  bodyOf: (value: string) => string[];
};

const assertConfig = (config: ResourceNamesConfig): void => {
  if (!PREFIX.test(config.prefix)) {
    throw new Error(`prefix '${config.prefix}' must match ${PREFIX.source}`);
  }
  const root = config.pathAliasRootType;
  if (
    root !== undefined &&
    (!UNQUALIFIED_TYPE.test(root) || root === PATH_TYPE)
  ) {
    throw new Error(`'${root}' cannot root a path alias`);
  }
};

const parseAlias = (parts: string[]): NameResult<ParsedName> => {
  const rootId = parts[1];
  const idProblem = idError(rootId);
  if (idProblem) return fail(idProblem);
  const rest = parts.slice(3);
  if (rest.length === 0) return fail('an alias has a segment');
  const segments: string[] = [];
  for (const segment of rest) {
    const raw = decodePathSegment(segment);
    if (raw === null) return fail(`'${segment}' is not a canonical segment`);
    segments.push(raw);
  }
  return { ok: true, value: { kind: 'alias', rootId, segments } };
};

/** Builders and parsers of names and path aliases. */
const createNameBuilders = (grammar: Grammar) => {
  const { prefix, pathAliasRootType, bodyOf } = grammar;

  /** Builds a name from its containment chain, root first. */
  const buildName = (args: { steps: NameStep[] }): string => {
    const error = stepsError(args.steps);
    if (error) throw new Error(error);
    const parts = args.steps.flatMap((step) => {
      return step.id === undefined ? [step.type] : [step.type, step.id];
    });
    return `${prefix}${parts.join('/')}`;
  };

  /** Builds a path alias from raw (unencoded) path segments. */
  const buildPathAlias = (args: {
    rootId: string;
    segments: string[];
  }): string => {
    if (pathAliasRootType === undefined) {
      throw new Error('this grammar has no path aliases');
    }
    const error = idError(args.rootId);
    if (error) throw new Error(error);
    if (args.segments.length === 0) throw new Error('an alias has a segment');
    const encoded = args.segments.map(encodePathSegment);
    return `${prefix}${pathAliasRootType}/${args.rootId}/${PATH_TYPE}/${encoded.join('/')}`;
  };

  /** Parses a name or a path alias; never a pattern. */
  const parseName = (value: string): NameResult<ParsedName> => {
    if (!value.startsWith(prefix)) {
      return fail(`a name starts with '${prefix}'`);
    }
    const parts = bodyOf(value);
    if (
      pathAliasRootType !== undefined &&
      parts[0] === pathAliasRootType &&
      parts[2] === PATH_TYPE
    ) {
      return parseAlias(parts);
    }
    const steps: NameStep[] = [];
    for (let i = 0; i < parts.length; i += 2) {
      steps.push(
        i + 1 < parts.length
          ? { type: parts[i], id: parts[i + 1] }
          : { type: parts[i] }
      );
    }
    const error = stepsError(steps);
    if (error) return fail(error);
    return { ok: true, value: { kind: 'name', steps } };
  };

  /** The leaf's type: the last step's, `path` for an alias. */
  const leafType = (parsed: ParsedName): string => {
    return parsed.kind === 'alias'
      ? PATH_TYPE
      : parsed.steps[parsed.steps.length - 1].type;
  };

  /** Every ancestor node of a name, itself first, the root last. */
  const ancestors = (value: string): string[] => {
    const segments = bodyOf(value);
    return segments.map((_, index) => {
      return `${prefix}${segments.slice(0, segments.length - index).join('/')}`;
    });
  };

  return { buildName, buildPathAlias, parseName, leafType, ancestors };
};

/** Validation and reading of patterns. */
const createPatternReaders = (grammar: Grammar) => {
  const { prefix, bodyOf } = grammar;

  /** Validates a resource pattern; `null` when it is well formed. */
  const patternError = (pattern: string): string | null => {
    if (pattern === '*') return null;
    if (!pattern.startsWith(prefix)) {
      return `a resource pattern is '*' or starts with '${prefix}'`;
    }
    const parts = bodyOf(pattern);
    const shapeError = segmentShapeError(parts);
    if (shapeError) return shapeError;
    const badType = literalTypes(parts).find((type) => {
      return !TYPE.test(type);
    });
    if (badType !== undefined) {
      return `type '${badType}' must match ${TYPE.source}`;
    }
    return null;
  };

  /** The types a well-formed pattern names literally, for a registry to check. */
  const patternTypes = (pattern: string): string[] => {
    if (pattern === '*' || patternError(pattern)) return [];
    return literalTypes(bodyOf(pattern));
  };

  /** A well-formed pattern's segments, `**` among them. */
  const splitPattern = (pattern: string): string[] => {
    const error = patternError(pattern);
    if (error) throw new Error(error);
    return bodyOf(pattern);
  };

  /** The kind of each segment of a well-formed pattern, aligned with `splitPattern`. */
  const patternKinds = (pattern: string): SegmentKind[] => {
    return kindsOf(splitPattern(pattern));
  };

  /** Whether `pattern` names path aliases: it names the `path` node. */
  const isPathAliasPattern = (args: { pattern: string }): boolean => {
    if (args.pattern === '*' || patternError(args.pattern)) return false;
    return patternKinds(args.pattern).includes('path');
  };

  return {
    patternError,
    patternTypes,
    splitPattern,
    patternKinds,
    isPathAliasPattern,
  };
};

type PatternReaders = ReturnType<typeof createPatternReaders>;

const segmentsOf = (parts: string[]): Segment[] => {
  const kinds = kindsOf(parts);
  return parts.map((part, index) => {
    return part === '**'
      ? ANY_SEGMENTS
      : { units: segmentUnits(part), kind: kinds[index] };
  });
};

const regexOf = (args: { prefix: string; segments: Segment[] }): string => {
  let body = '';
  let atStart = true;
  let atType = true;
  let inPath = false;
  for (const segment of args.segments) {
    if (segment === ANY_SEGMENTS) {
      body += inPath ? '(?:/[^/]+)*' : stepsSource({ atStart, atType });
      atType = true;
      continue;
    }
    body += `${atStart ? '' : '/'}${elementSource(segment)}`;
    atStart = false;
    atType = !atType;
    inPath = inPath || segment.kind === 'path';
  }
  return `^${escapeRegex(args.prefix)}${body}(?:/.*)?$`;
};

/** Matching a pattern against a name, and two patterns against each other. */
const createPatternMatchers = (grammar: Grammar, readers: PatternReaders) => {
  const { prefix, bodyOf } = grammar;
  const { patternError } = readers;
  const segmentsOfPattern = (pattern: string): Segment[] => {
    return segmentsOf(readers.splitPattern(pattern));
  };

  /** True when `pattern` matches `name` or any of its ancestors. */
  const matchPattern = (args: { pattern: string; name: string }): boolean => {
    if (args.pattern === '*') return true;
    if (patternError(args.pattern) || !args.name.startsWith(prefix)) {
      return false;
    }
    const pattern = segmentsOfPattern(args.pattern);
    const parts = bodyOf(args.name);
    const kinds = kindsOf(parts);
    const name = parts.map((part) => {
      return units({ text: part, glob: false, percent: true });
    });
    return memoizedWalk((walk, i, j) => {
      if (i === pattern.length) return true;
      if (j === name.length) return false;
      const segment = pattern[i];
      if (segment === ANY_SEGMENTS) return walk(i + 1, j) || walk(i, j + 1);
      return (
        segment.kind === kinds[j] &&
        unitsMatch(segment.units, name[j]) &&
        walk(i + 1, j + 1)
      );
    });
  };

  /** True when every name `inner` reaches, `outer` reaches. Sound: `true` is never wrong. */
  const patternCovers = (args: { outer: string; inner: string }): boolean => {
    if (args.outer === '*') return true;
    if (args.inner === '*') return false;
    const outer = segmentsOfPattern(args.outer);
    const inner = segmentsOfPattern(args.inner);
    return memoizedWalk((walk, i, j) => {
      if (i === outer.length) return true;
      if (j === inner.length) return false;
      const o = outer[i];
      const n = inner[j];
      if (o === ANY_SEGMENTS) return walk(i + 1, j) || walk(i, j + 1);
      if (n === ANY_SEGMENTS) return false;
      return (
        o.kind === n.kind && unitsCover(o.units, n.units) && walk(i + 1, j + 1)
      );
    });
  };

  /** True when some name is reached by both patterns. */
  const patternsOverlap = (args: { a: string; b: string }): boolean => {
    if (args.a === '*' || args.b === '*') return true;
    const a = segmentsOfPattern(args.a);
    const b = segmentsOfPattern(args.b);
    return memoizedWalk((walk, i, j) => {
      if (i === a.length) return continues({ ended: a, rest: b.slice(j) });
      if (j === b.length) return continues({ ended: b, rest: a.slice(i) });
      const x = a[i];
      const y = b[j];
      if (x === ANY_SEGMENTS) return walk(i + 1, j) || walk(i, j + 1);
      if (y === ANY_SEGMENTS) return walk(i, j + 1) || walk(i + 1, j);
      return (
        x.kind === y.kind &&
        unitsOverlap(x.units, y.units) &&
        walk(i + 1, j + 1)
      );
    });
  };

  /**
   * The regular expression matching exactly the names `matchPattern` says
   * `pattern` reaches, for a store that filters rows by it; JavaScript and
   * PostgreSQL (`~`) read it alike.
   */
  const patternRegex = (args: { pattern: string }): string => {
    if (args.pattern === '*') return `^${escapeRegex(prefix)}`;
    return regexOf({ prefix, segments: segmentsOfPattern(args.pattern) });
  };

  return { matchPattern, patternCovers, patternsOverlap, patternRegex };
};

export type ResourceNames = ReturnType<typeof createResourceNames>;

/** The grammar of one deployment's resource names, bound to its prefix. */
export const createResourceNames = (config: ResourceNamesConfig) => {
  assertConfig(config);
  const grammar: Grammar = {
    prefix: config.prefix,
    pathAliasRootType: config.pathAliasRootType,
    bodyOf: (value) => {
      return value.slice(config.prefix.length).split('/');
    },
  };
  const readers = createPatternReaders(grammar);
  return {
    prefix: config.prefix,
    pathAliasRootType: config.pathAliasRootType,
    ...createNameBuilders(grammar),
    ...readers,
    ...createPatternMatchers(grammar, readers),
  };
};
