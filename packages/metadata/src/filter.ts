import type { Scalar } from './json';

/** The JSON types that order. */
export type Orderable = string | number;

export type RangeOperator = 'gt' | 'gte' | 'lt' | 'lte';

/** A test of one top-level field of the bag. */
export type MetadataFieldFilter =
  | { kind: 'eq'; field: string; value: Scalar }
  | { kind: 'in'; field: string; values: Scalar[] }
  | {
      kind: 'range';
      field: string;
      operator: RangeOperator;
      value: Orderable;
    }
  | { kind: 'prefix'; field: string; value: string }
  | { kind: 'exists'; field: string; value: boolean };

/**
 * A filter as every backend evaluates it. Each node is either true or false
 * for a bag, never unknown, so `not` is an exact complement. An `and` of
 * nothing passes every bag and an `or` of nothing passes none.
 */
export type MetadataFilter =
  | { kind: 'and'; filters: MetadataFilter[] }
  | { kind: 'or'; filters: MetadataFilter[] }
  | { kind: 'not'; filter: MetadataFilter }
  | MetadataFieldFilter;
