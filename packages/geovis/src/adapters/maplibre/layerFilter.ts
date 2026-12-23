import { readMetadataFilter } from '@ttoss/metadata';

import type { LayerFilter, LayerWhereFilter } from '../../spec/types';
import { whereToExpression } from './whereToExpression';

/** Comparison operators that compile to `[operator, ['get', property], value]`. */
const COMPARISON_EXPRESSIONS: Record<string, string> = {
  eq: '==',
  neq: '!=',
  gt: '>',
  gte: '>=',
  lt: '<',
  lte: '<=',
};

/**
 * Compiles a layer's `filter` to a MapLibre filter expression, reading the
 * property directly from `feature.properties` via `['get', property]` — the
 * same direct-access path `propertyName` uses elsewhere in this package, not
 * the `mapData`-joined feature-state value.
 */
export const layerFilterToExpression = (
  filter: LayerFilter | LayerWhereFilter
): unknown[] => {
  if ('where' in filter) {
    const where = readMetadataFilter(filter.where, { name: 'where' });
    return whereToExpression(where ?? { kind: 'and', filters: [] });
  }
  const getProp = ['get', filter.property];
  if (filter.operator === 'in') {
    return ['in', getProp, ['literal', filter.value]];
  }
  if (filter.operator === 'not-in') {
    return ['!', ['in', getProp, ['literal', filter.value]]];
  }
  return [COMPARISON_EXPRESSIONS[filter.operator], getProp, filter.value];
};
