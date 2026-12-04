/**
 * The grammar of resource names, independent of their prefix:
 *
 * ```
 * name  = prefix step *("/" step)
 * step  = type "/" id            ; the last step may be a type alone, and
 *                                ; its parent's id "*" (every parent)
 * type  = [product "."] name     ; name [a-z][a-z0-9_]*
 * alias = prefix root "/" rid "/path" 1*("/" segment)
 * ```
 *
 * Every segment boundary of a name is an ancestor node, so a pattern reaches
 * a name when it matches the name or any prefix of it.
 */

import { ONE, STAR, type Unit, units, unitsMatch } from './glob';

/** The reserved type naming a path alias. */
export const PATH_TYPE = 'path';

/** The parent id of a collection that spans every parent of its type. */
export const ANY_PARENT_ID = '*';

export const PREFIX = /^[a-z][a-z0-9]*:$/;
export const TYPE = /^(?:[a-z][a-z0-9_]*\.)?[a-z][a-z0-9_]*$/;
export const UNQUALIFIED_TYPE = /^[a-z][a-z0-9_]*$/;
const ID = /^[A-Za-z0-9._:@-]+$/;
const UNRESERVED = /^[A-Za-z0-9._~-]$/;
const ENCODED_SEGMENT = /^(?:[A-Za-z0-9._~-]|%[0-9A-F]{2})+$/;
const PATTERN_ESCAPE = /%(?![0-9A-F]{2})/;

export type NameStep = { type: string; id?: string };

export type ParsedName =
  | { kind: 'name'; steps: NameStep[] }
  | { kind: 'alias'; rootId: string; segments: string[] };

export type NameResult<T> =
  { ok: true; value: T } | { ok: false; error: string };

/**
 * Where a segment sits: a step's type or id, an alias's `path` node, or one
 * of its path segments. A pattern segment matches only a segment of its kind.
 */
export type SegmentKind = 'type' | 'id' | 'path' | 'data';

export const fail = <T>(error: string): NameResult<T> => {
  return { ok: false, error };
};

const isDotSegment = (value: string): boolean => {
  return value === '.' || value === '..';
};

export const idError = (id: string): string | null => {
  if (!ID.test(id)) return `id '${id}' must match ${ID.source}`;
  if (isDotSegment(id)) return `'${id}' is not an id`;
  return null;
};

/**
 * Whether `value` is spelled as a type; `qualified` also accepts a product's
 * type (`acme.report`).
 */
export const isTypeName = (args: {
  value: unknown;
  qualified: boolean;
}): boolean => {
  if (typeof args.value !== 'string') return false;
  return (args.qualified ? TYPE : UNQUALIFIED_TYPE).test(args.value);
};

/** Whether `value` may be a step's id. */
export const isNameId = (value: string): boolean => {
  return idError(value) === null;
};

/** Percent-encodes one raw path segment: every byte outside RFC 3986 unreserved, uppercase hex. */
export const encodePathSegment = (raw: string): string => {
  if (raw === '' || isDotSegment(raw)) {
    throw new Error(`'${raw}' is not a path segment`);
  }
  let out = '';
  for (const char of raw) {
    if (UNRESERVED.test(char)) {
      out += char;
      continue;
    }
    for (const byte of new TextEncoder().encode(char)) {
      out += `%${byte.toString(16).toUpperCase().padStart(2, '0')}`;
    }
  }
  return out;
};

/** The raw segment of a canonical encoded one, `null` when not canonical. */
export const decodePathSegment = (encoded: string): string | null => {
  if (!ENCODED_SEGMENT.test(encoded)) return null;
  let raw: string;
  try {
    raw = decodeURIComponent(encoded);
  } catch {
    return null;
  }
  if (raw === '' || isDotSegment(raw)) return null;
  return encodePathSegment(raw) === encoded ? raw : null;
};

/** Only the parent of a collection leaf, below the root, may be every parent. */
const isAnyParent = (steps: NameStep[], index: number): boolean => {
  return (
    steps[index].id === ANY_PARENT_ID &&
    index > 0 &&
    index === steps.length - 2 &&
    steps[index + 1].id === undefined
  );
};

export const stepsError = (steps: NameStep[]): string | null => {
  if (steps.length === 0) return 'a name has at least one step';
  for (const [index, step] of steps.entries()) {
    if (!TYPE.test(step.type)) {
      return `type '${step.type}' must match ${TYPE.source}`;
    }
    if (step.type === PATH_TYPE) return `'${PATH_TYPE}' is a reserved type`;
    if (step.id === undefined) {
      if (index < steps.length - 1) return 'only the last step may omit its id';
      continue;
    }
    if (isAnyParent(steps, index)) continue;
    const error = idError(step.id);
    if (error) return error;
  }
  return null;
};

export const ANY_SEGMENTS = Symbol('any_segments');

export type Kind = SegmentKind;
export type Segment = { units: Unit[]; kind: Kind } | typeof ANY_SEGMENTS;

const kindAfter = (kind: Kind): Kind => {
  if (kind === 'type') return 'id';
  if (kind === 'id') return 'type';
  return 'data';
};

/** Types and ids alternate, a type follows `**`, and `path` turns the rest into path segments. */
export const kindsOf = (parts: string[]): Kind[] => {
  let next: Kind = 'type';
  return parts.map((part) => {
    const kind = next === 'type' && part === PATH_TYPE ? 'path' : next;
    if (part !== '**') next = kindAfter(kind);
    else if (kind !== 'data') next = 'type';
    return kind;
  });
};

/** The types a pattern names literally, its wildcards aside. */
export const literalTypes = (parts: string[]): string[] => {
  const kinds = kindsOf(parts);
  return parts.filter((part, index) => {
    return kinds[index] === 'type' && !/[*?]/.test(part);
  });
};

export const segmentShapeError = (parts: string[]): string | null => {
  for (const part of parts) {
    if (part === '') return 'a segment is never empty';
    if (isDotSegment(part)) return "'.' and '..' are refused";
    if (part.includes('**') && part !== '**') return "'**' is a whole segment";
    if (PATTERN_ESCAPE.test(part)) {
      return "'%' is followed by two uppercase hex digits";
    }
  }
  if (parts[parts.length - 1] === '**') return "'**' is never the last segment";
  return null;
};

export const segmentUnits = (segment: string): Unit[] => {
  return units({ text: segment, glob: true, percent: true });
};

/** One pattern segment's units: `*`, `?`, else one encoded character. */
export const splitPatternSegment = (segment: string): string[] => {
  return segmentUnits(segment).map((unit) => {
    if (unit === STAR) return '*';
    if (unit === ONE) return '?';
    return unit;
  });
};

/** True when one pattern segment (never `**`) matches one name segment. */
export const matchNameSegment = (args: {
  pattern: string;
  segment: string;
}): boolean => {
  return unitsMatch(
    segmentUnits(args.pattern),
    units({ text: args.segment, glob: false, percent: true })
  );
};

/** The raw character one name unit stands for; `null` for a unit no name holds. */
export const decodeNameUnit = (unit: string): string | null => {
  if (UNRESERVED.test(unit)) return unit;
  if (!unit.startsWith('%')) return null;
  const raw = decodePathSegment(unit);
  return raw === null || raw === '/' ? null : raw;
};

/**
 * Whether the names past a matched pattern can still meet `rest`: past path
 * segments only path segments follow.
 */
export const continues = (args: {
  ended: Segment[];
  rest: Segment[];
}): boolean => {
  const last = args.ended[args.ended.length - 1];
  if (last === ANY_SEGMENTS || (last.kind !== 'path' && last.kind !== 'data')) {
    return true;
  }
  return args.rest.every((segment) => {
    return segment === ANY_SEGMENTS || segment.kind === 'data';
  });
};

// One character of a canonical name segment: the unit the matcher reads.
const UNIT_SOURCE =
  '(?:[^/%]|%[0-7][0-9A-F]|%[C-D][0-9A-F]%[89AB][0-9A-F]|%E[0-9A-F](?:%[89AB][0-9A-F]){2}|%F[0-7](?:%[89AB][0-9A-F]){3})';

const escapeUnit = (unit: string): string => {
  return unit.replace(/[\\^$.|?*+()[\]{}]/g, '\\$&');
};

const segmentSource = (segment: Unit[]): string => {
  return segment
    .map((unit) => {
      if (unit === STAR) return `${UNIT_SOURCE}*`;
      if (unit === ONE) return UNIT_SOURCE;
      return escapeUnit(unit);
    })
    .join('');
};

// A type position whose segment is not the alias's `path` node.
const NOT_PATH = `(?!${PATH_TYPE}(?:/|$))`;
// One whole step: a type other than `path`, then its id.
const STEP = `${NOT_PATH}[^/]+/[^/]+`;

export const elementSource = (segment: {
  units: Unit[];
  kind: Kind;
}): string => {
  const glob = segment.units.some((unit) => {
    return unit === STAR || unit === ONE;
  });
  const guard = segment.kind === 'type' && glob ? NOT_PATH : '';
  return `${guard}${segmentSource(segment.units)}`;
};

/** `**` outside path segments: whole steps, so the next segment is a type. */
export const stepsSource = (args: {
  atStart: boolean;
  atType: boolean;
}): string => {
  if (args.atStart) return `(?:${STEP}/)*`;
  return `${args.atType ? '' : '/[^/]+'}(?:/${STEP})*`;
};

export const escapeRegex = (text: string): string => {
  return text.replace(/[\\^$.|?*+()[\]{}]/g, '\\$&');
};
