import type { MetadataFieldFilter, MetadataFilter } from '@ttoss/metadata';

const RANGE_EXPRESSIONS = { gt: '>', gte: '>=', lt: '<', lte: '<=' } as const;

/**
 * MapLibre reads an absent property as `null`, and an expression that meets a
 * type it does not take fails the whole filter, a surrounding `!` included.
 * Each test is therefore guarded by presence or type, so it is always true or
 * false and a negation is its exact complement.
 */
const fieldToExpression = (filter: MetadataFieldFilter): unknown[] => {
  const value = ['get', filter.field];
  // A bare `$id` or `$type` would read as MapLibre's legacy filter syntax.
  const present = ['has', ['literal', filter.field]];
  const isType = (type: string) => {
    return ['==', ['typeof', value], type];
  };
  switch (filter.kind) {
    case 'eq':
      return ['all', present, ['==', value, filter.value]];
    case 'in':
      return [
        'all',
        present,
        [
          'any',
          isType('string'),
          isType('number'),
          isType('boolean'),
          isType('null'),
        ],
        ['in', value, ['literal', filter.values]],
      ];
    case 'range':
      return [
        'all',
        isType(typeof filter.value),
        [RANGE_EXPRESSIONS[filter.operator], value, filter.value],
      ];
    case 'prefix':
      return [
        'all',
        isType('string'),
        ['==', ['index-of', filter.value, value], 0],
      ];
    case 'exists':
      return filter.value ? present : ['!', present];
  }
};

/** Compiles a `@ttoss/metadata` filter to a MapLibre filter expression. */
export const whereToExpression = (filter: MetadataFilter): unknown[] => {
  switch (filter.kind) {
    case 'and':
      return ['all', ...filter.filters.map(whereToExpression)];
    case 'or':
      return ['any', ...filter.filters.map(whereToExpression)];
    case 'not':
      return ['!', whereToExpression(filter.filter)];
    default:
      return fieldToExpression(filter);
  }
};
