import type {
  MetadataFieldFilter,
  MetadataFilter,
  Orderable,
  RangeOperator,
} from './filter';
import { isPlainObject } from './json';

/**
 * Text orders by code point, which is what UTF-8 bytes order by in a database.
 * JavaScript's `<` compares UTF-16 units and places emoji before `\uFFFD`.
 */
const compareText = (a: string, b: string): number => {
  const left = Array.from(a);
  const right = Array.from(b);
  const length = Math.min(left.length, right.length);
  for (let i = 0; i < length; i++) {
    const difference = left[i].codePointAt(0)! - right[i].codePointAt(0)!;
    if (difference !== 0) return difference;
  }
  return left.length - right.length;
};

/** `undefined` when the two are not of the same orderable type. */
const compare = (actual: unknown, value: Orderable): number | undefined => {
  if (typeof actual === 'string' && typeof value === 'string') {
    return compareText(actual, value);
  }
  if (typeof actual === 'number' && typeof value === 'number') {
    return actual - value;
  }
  return undefined;
};

const RANGE: Record<RangeOperator, (order: number) => boolean> = {
  gt: (order) => {
    return order > 0;
  },
  gte: (order) => {
    return order >= 0;
  },
  lt: (order) => {
    return order < 0;
  },
  lte: (order) => {
    return order <= 0;
  },
};

const matchesField = (
  filter: MetadataFieldFilter,
  bag: Record<string, unknown>
): boolean => {
  const present = Object.hasOwn(bag, filter.field);
  const actual = present ? bag[filter.field] : undefined;
  switch (filter.kind) {
    case 'eq':
      return actual === filter.value;
    case 'in':
      return filter.values.some((value) => {
        return actual === value;
      });
    case 'range': {
      const order = compare(actual, filter.value);
      return order !== undefined && RANGE[filter.operator](order);
    }
    case 'prefix':
      return typeof actual === 'string' && actual.startsWith(filter.value);
    case 'exists':
      return present === filter.value;
  }
};

/**
 * Whether a bag passes the filter: the reference meaning every compiled
 * backend reproduces. Anything but an object reads as an empty bag.
 */
export const matchesMetadataFilter = (args: {
  filter: MetadataFilter | undefined;
  metadata: unknown;
}): boolean => {
  const bag = isPlainObject(args.metadata) ? args.metadata : {};
  const matches = (filter: MetadataFilter): boolean => {
    switch (filter.kind) {
      case 'and':
        return filter.filters.every(matches);
      case 'or':
        return filter.filters.some(matches);
      case 'not':
        return !matches(filter.filter);
      default:
        return matchesField(filter, bag);
    }
  };
  return args.filter === undefined || matches(args.filter);
};
