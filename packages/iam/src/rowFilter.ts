import { matchGlob } from './glob';

/**
 * Whose bag a tag test reads: the row's tags, its parent's, or the system
 * tags of either, which only the platform writes.
 */
export type TagSource = 'row' | 'parent' | 'rowSystem' | 'parentSystem';

/**
 * Which rows of one listed type a caller may read, store-independent. Every
 * leaf is two-valued: a row lacking the column it reads (no path, no tags)
 * fails it, never yields an unknown.
 */
export type RowFilter =
  | { kind: 'all' }
  | { kind: 'none' }
  | { kind: 'and'; filters: RowFilter[] }
  | { kind: 'or'; filters: RowFilter[] }
  | { kind: 'not'; filter: RowFilter }
  /** The row's id, or its parent's, matches a glob over id characters. */
  | { kind: 'id'; field: 'id' | 'parentId'; glob: string }
  /** The row has a path and it matches `regex` (POSIX-compatible, anchored). */
  | { kind: 'path'; regex: string }
  /** The bag holds `key` with exactly `value`. */
  | { kind: 'tagEquals'; source: TagSource; key: string; value: string }
  /** The bag's value for `key`, empty when absent, matches a glob. */
  | { kind: 'tagLike'; source: TagSource; key: string; pattern: string };

export const ALL: RowFilter = { kind: 'all' };
export const NONE: RowFilter = { kind: 'none' };

/** The conjunction, flattened: `none` absorbs, `all` drops out. */
export const and = (filters: RowFilter[]): RowFilter => {
  const kept: RowFilter[] = [];
  for (const filter of filters) {
    if (filter.kind === 'none') return NONE;
    if (filter.kind === 'all') continue;
    if (filter.kind === 'and') kept.push(...filter.filters);
    else kept.push(filter);
  }
  if (kept.length === 0) return ALL;
  return kept.length === 1 ? kept[0] : { kind: 'and', filters: kept };
};

/** The disjunction, flattened: `all` absorbs, `none` drops out. */
export const or = (filters: RowFilter[]): RowFilter => {
  const kept: RowFilter[] = [];
  for (const filter of filters) {
    if (filter.kind === 'all') return ALL;
    if (filter.kind === 'none') continue;
    if (filter.kind === 'or') kept.push(...filter.filters);
    else kept.push(filter);
  }
  if (kept.length === 0) return NONE;
  return kept.length === 1 ? kept[0] : { kind: 'or', filters: kept };
};

export const not = (filter: RowFilter): RowFilter => {
  if (filter.kind === 'all') return NONE;
  if (filter.kind === 'none') return ALL;
  if (filter.kind === 'not') return filter.filter;
  return { kind: 'not', filter };
};

/** A row as a filter reads it. */
export type FilteredRow = {
  id: string;
  parentId?: string;
  path?: string | null;
  tags?: Record<string, string> | null;
  parentTags?: Record<string, string> | null;
  systemTags?: Record<string, string> | null;
  parentSystemTags?: Record<string, string> | null;
};

const BAGS: Record<TagSource, keyof FilteredRow> = {
  row: 'tags',
  parent: 'parentTags',
  rowSystem: 'systemTags',
  parentSystem: 'parentSystemTags',
};

/** The bag's own value for `key`; never one inherited from `Object.prototype`. */
const tagValue = (args: {
  row: FilteredRow;
  source: TagSource;
  key: string;
}): string | undefined => {
  const bag = args.row[BAGS[args.source]];
  return bag && typeof bag === 'object' && Object.hasOwn(bag, args.key)
    ? bag[args.key]
    : undefined;
};

type Leaf<K extends RowFilter['kind']> = Extract<RowFilter, { kind: K }>;

type Match = (filter: RowFilter) => boolean;

const READERS: {
  [K in RowFilter['kind']]: (
    filter: Leaf<K>,
    row: FilteredRow,
    match: Match
  ) => boolean;
} = {
  all: () => {
    return true;
  },
  none: () => {
    return false;
  },
  and: (filter, _row, match) => {
    return filter.filters.every(match);
  },
  or: (filter, _row, match) => {
    return filter.filters.some(match);
  },
  not: (filter, _row, match) => {
    return !match(filter.filter);
  },
  id: (filter, row) => {
    const value = filter.field === 'id' ? row.id : row.parentId;
    return value !== undefined && matchGlob({ pattern: filter.glob, value });
  },
  path: (filter, row) => {
    return (
      typeof row.path === 'string' &&
      new RegExp(filter.regex, 'u').test(row.path)
    );
  },
  tagEquals: (filter, row) => {
    return tagValue({ row, ...filter }) === filter.value;
  },
  tagLike: (filter, row) => {
    return matchGlob({
      pattern: filter.pattern,
      value: tagValue({ row, ...filter }) ?? '',
    });
  },
};

/** Whether `row` passes `filter`: the in-memory reading every store must agree with. */
export const matchesRow = (args: {
  filter: RowFilter;
  row: FilteredRow;
}): boolean => {
  const read = READERS[args.filter.kind] as (
    filter: RowFilter,
    row: FilteredRow,
    match: Match
  ) => boolean;
  return read(args.filter, args.row, (filter) => {
    return matchesRow({ filter, row: args.row });
  });
};
