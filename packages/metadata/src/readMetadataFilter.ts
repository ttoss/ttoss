import { MetadataError, type MetadataErrorCode } from './error';
import type { MetadataFilter, RangeOperator } from './filter';
import { isPlainObject, isScalar, isStorableText, type Scalar } from './json';

export type MetadataFilterOptions = {
  /** The request field carrying the filter, named in refusals. Default `metadata`. */
  name?: string;
  /** Nested `$and`, `$or` and `$not`. Default 8. */
  maxDepth?: number;
  /** Field tests in the whole filter, each value of a list counted. Default 256. */
  maxConditions?: number;
};

/** Refuses with the reason alone; `named` says which filter it is about. */
const refuse = (
  code: MetadataErrorCode,
  message: string,
  field?: string
): never => {
  throw new MetadataError({ code, message, field });
};

const named = <T>(name: string, read: () => T): T => {
  try {
    return read();
  } catch (error) {
    if (!(error instanceof MetadataError)) throw error;
    const { code, field, message } = error;
    const subject =
      field === undefined ? `${name} filter` : `${name} filter '${field}'`;
    throw new MetadataError({ code, message: `${subject}: ${message}`, field });
  }
};

/** In key order, so one filter reads as one tree however its keys are written. */
const entriesOf = (value: Record<string, unknown>): [string, unknown][] => {
  return Object.keys(value)
    .sort()
    .map((key) => {
      return [key, value[key]];
    });
};

type OperatorReader = (args: {
  field: string;
  operand: unknown;
}) => MetadataFilter;

const readScalar = (field: string, operand: unknown): Scalar => {
  return isScalar(operand)
    ? operand
    : refuse(
        'invalid_operand',
        'takes a string, a number, a boolean or null',
        field
      );
};

const readList = (field: string, operand: unknown): Scalar[] => {
  return Array.isArray(operand) && operand.length > 0 && operand.every(isScalar)
    ? operand
    : refuse('invalid_operand', 'takes a non-empty list of values', field);
};

const eq: OperatorReader = ({ field, operand }) => {
  return { kind: 'eq', field, value: readScalar(field, operand) };
};

const isIn: OperatorReader = ({ field, operand }) => {
  return { kind: 'in', field, values: readList(field, operand) };
};

const negated = (read: OperatorReader): OperatorReader => {
  return (args) => {
    return { kind: 'not', filter: read(args) };
  };
};

const range = (operator: RangeOperator): OperatorReader => {
  return ({ field, operand }) => {
    const value = readScalar(field, operand);
    return typeof value === 'string' || typeof value === 'number'
      ? { kind: 'range', field, operator, value }
      : refuse(
          'invalid_operand',
          `${operator} takes a string or a number`,
          field
        );
  };
};

const OPERATORS = new Map<string, OperatorReader>([
  ['eq', eq],
  ['neq', negated(eq)],
  ['in', isIn],
  ['not_in', negated(isIn)],
  ['gt', range('gt')],
  ['gte', range('gte')],
  ['lt', range('lt')],
  ['lte', range('lte')],
  [
    'prefix',
    ({ field, operand }) => {
      return typeof operand === 'string' && isStorableText(operand)
        ? { kind: 'prefix', field, value: operand }
        : refuse('invalid_operand', 'prefix takes a string', field);
    },
  ],
  [
    'exists',
    ({ field, operand }) => {
      return typeof operand === 'boolean'
        ? { kind: 'exists', field, value: operand }
        : refuse('invalid_operand', 'exists takes true or false', field);
    },
  ],
]);

const allOf = (filters: MetadataFilter[]): MetadataFilter => {
  return filters.length === 1 ? filters[0] : { kind: 'and', filters };
};

const readField = (field: string, value: unknown): MetadataFilter => {
  if (!isStorableText(field)) {
    return refuse('invalid_value', 'the field name cannot be stored', field);
  }
  if (!isPlainObject(value)) return eq({ field, operand: value });
  const operators = entriesOf(value);
  if (operators.length === 0) {
    return refuse('empty_filter', 'names no operator', field);
  }
  return allOf(
    operators.map(([name, operand]) => {
      const read = OPERATORS.get(name);
      return read
        ? read({ field, operand })
        : refuse(
            'unknown_operator',
            `'${name}' is not an operator; use one of ${[...OPERATORS.keys()].join(', ')}`,
            field
          );
    })
  );
};

const countConditions = (filter: MetadataFilter): number => {
  if (filter.kind === 'and' || filter.kind === 'or') {
    return filter.filters.reduce((total, item) => {
      return total + countConditions(item);
    }, 0);
  }
  if (filter.kind === 'not') return countConditions(filter.filter);
  return filter.kind === 'in' ? filter.values.length : 1;
};

const readRoot = (
  value: unknown,
  { maxDepth, maxConditions }: { maxDepth: number; maxConditions: number }
): MetadataFilter => {
  const readGroup = (group: unknown, depth: number): MetadataFilter => {
    if (!isPlainObject(group)) {
      return refuse('not_an_object', 'must be an object of field filters');
    }
    if (depth > maxDepth) {
      return refuse('too_deep', `nests deeper than ${maxDepth} levels`);
    }
    const entries = entriesOf(group);
    // A nested empty group would silently pass, or under `$not` refuse, every row.
    if (entries.length === 0 && depth > 0) {
      return refuse('empty_filter', 'a nested filter names no field');
    }
    return allOf(
      entries.map(([key, item]): MetadataFilter => {
        if (key === '$not') {
          return { kind: 'not', filter: readGroup(item, depth + 1) };
        }
        if (key !== '$and' && key !== '$or') return readField(key, item);
        if (!Array.isArray(item) || item.length === 0) {
          return refuse(
            'invalid_operand',
            `${key} takes a non-empty list of filters`
          );
        }
        return {
          kind: key === '$and' ? 'and' : 'or',
          filters: item.map((nested) => {
            return readGroup(nested, depth + 1);
          }),
        };
      })
    );
  };

  const filter = readGroup(value, 0);
  if (countConditions(filter) > maxConditions) {
    return refuse(
      'too_many_conditions',
      `has more than ${maxConditions} conditions`
    );
  }
  return filter;
};

/**
 * Reads a filter as a request carries it: an object of fields, all of which
 * must hold, and of the combinators `$and`, `$or` and `$not`. `undefined` when
 * the request carries none.
 *
 * @throws {MetadataError}
 */
export const readMetadataFilter = (
  value: unknown,
  {
    name = 'metadata',
    maxDepth = 8,
    maxConditions = 256,
  }: MetadataFilterOptions = {}
): MetadataFilter | undefined => {
  if (value === undefined || value === null) return undefined;
  return named(name, () => {
    return readRoot(value, { maxDepth, maxConditions });
  });
};

/**
 * Reads the filter from a query parameter, where it travels as JSON text: a
 * `key:value` spelling cannot say whether `3` is a number or a string.
 *
 * @throws {MetadataError}
 */
export const parseMetadataFilter = (
  text: string | undefined,
  options: MetadataFilterOptions = {}
): MetadataFilter | undefined => {
  if (text === undefined) return undefined;
  const value = named(options.name ?? 'metadata', (): unknown => {
    try {
      return JSON.parse(text);
    } catch {
      return refuse('invalid_json', 'must be a JSON object');
    }
  });
  return readMetadataFilter(value, options);
};
