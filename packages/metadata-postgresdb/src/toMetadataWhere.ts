import type {
  MetadataFieldFilter,
  MetadataFilter,
  RangeOperator,
  Scalar,
} from '@ttoss/metadata';
import { Op, Sequelize, type WhereOptions } from 'sequelize';

const RANGE_OPERATORS: Record<RangeOperator, symbol> = {
  gt: Op.gt,
  gte: Op.gte,
  lt: Op.lt,
  lte: Op.lte,
};

/** Text as a function argument: `Sequelize.fn` doubles each `$` of a bare string. */
const textArgument = (value: string) => {
  return Sequelize.cast(value, 'text');
};

/** Every leaf is `FALSE`, never `NULL`, for a row it excludes, so `NOT` keeps it. */
const renderField = (args: {
  filter: MetadataFieldFilter;
  column: string;
}): WhereOptions => {
  const { filter } = args;
  const { field } = filter;
  const column = Sequelize.col(args.column);

  /** Containment, the test a GIN index on the column answers. */
  const holds = (value: Scalar): WhereOptions => {
    return Sequelize.where(column, {
      [Op.contains]: JSON.stringify({ [field]: value }),
    });
  };
  const isPresent = Sequelize.where(column, { [Op.ne]: null });
  const key = textArgument(field);
  const text = Sequelize.fn('jsonb_extract_path_text', column, key);
  const json = Sequelize.fn('jsonb_extract_path', column, key);
  const isOfType = (type: 'string' | 'number'): WhereOptions => {
    return Sequelize.where(
      Sequelize.fn('COALESCE', Sequelize.fn('jsonb_typeof', json), ''),
      type
    );
  };

  switch (filter.kind) {
    case 'eq':
      return { [Op.and]: [isPresent, holds(filter.value)] };
    case 'in':
      return {
        [Op.and]: [isPresent, { [Op.or]: filter.values.map(holds) }],
      };
    case 'range': {
      const operator = RANGE_OPERATORS[filter.operator];
      if (typeof filter.value === 'number') {
        return {
          [Op.and]: [
            isOfType('number'),
            Sequelize.where(json, {
              [operator]: Sequelize.cast(JSON.stringify(filter.value), 'jsonb'),
            }),
          ],
        };
      }
      // Bytes order by code point whatever the database's collation is.
      return {
        [Op.and]: [
          isOfType('string'),
          Sequelize.where(Sequelize.fn('convert_to', text, 'UTF8'), {
            [operator]: Sequelize.fn(
              'convert_to',
              textArgument(filter.value),
              'UTF8'
            ),
          }),
        ],
      };
    }
    case 'prefix':
      return {
        [Op.and]: [
          isOfType('string'),
          Sequelize.where(
            Sequelize.fn('starts_with', text, textArgument(filter.value)),
            true
          ),
        ],
      };
    case 'exists':
      return Sequelize.where(
        Sequelize.fn(
          'COALESCE',
          Sequelize.fn('jsonb_exists', column, key),
          false
        ),
        filter.value
      );
  }
};

/**
 * The `where` of a metadata filter over a `jsonb` column holding objects. It
 * selects exactly the rows `matchesMetadataFilter` passes.
 *
 * @param column the database column, qualified by its table's alias in the
 *   query (`Dataset.metadata`) when a join makes the bare name ambiguous.
 */
export const toMetadataWhere = (args: {
  filter: MetadataFilter | undefined;
  column: string;
}): WhereOptions => {
  const render = (filter: MetadataFilter): WhereOptions => {
    switch (filter.kind) {
      case 'and':
        return filter.filters.length > 0
          ? { [Op.and]: filter.filters.map(render) }
          : { [Op.and]: [Sequelize.literal('TRUE')] };
      case 'or':
        return filter.filters.length > 0
          ? { [Op.or]: filter.filters.map(render) }
          : { [Op.and]: [Sequelize.literal('FALSE')] };
      case 'not':
        // Wrapped so `NOT` applies to a `Sequelize.where` leaf as to an object.
        return { [Op.not]: { [Op.and]: [render(filter.filter)] } };
      default:
        return renderField({ filter, column: args.column });
    }
  };
  return args.filter === undefined ? {} : render(args.filter);
};
