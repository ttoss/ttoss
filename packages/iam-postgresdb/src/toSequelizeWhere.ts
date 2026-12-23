import type { RowFilter, TagSource } from '@ttoss/iam';
import { Op, Sequelize, type WhereOptions } from 'sequelize';

/**
 * A column of the listed rows. `alias` is its table's alias in the query: an
 * association's (queried with `subQuery: false`), or the root model's name. A
 * `tagLike` reads the column inside a function call, where an unqualified
 * root column is ambiguous once the query joins a table holding the same one.
 */
export type ColumnSpec = {
  column: string;
  alias?: string;
};

/** Where each part of a row a filter reads is stored. */
export type RowColumns = {
  id: ColumnSpec;
  /** The parent's public id; required to list across parents. */
  parentId?: ColumnSpec;
  /** The stored path (`/a/b.txt`); required for a type with a path alias. */
  path?: ColumnSpec;
  /** The row's JSONB tag bag. */
  tags?: ColumnSpec;
  /** The parent's JSONB tag bag; required to list across tagged parents. */
  parentTags?: ColumnSpec;
  /** The row's JSONB system-tag bag; by default `system_tags` of the row's table. */
  systemTags?: ColumnSpec;
  /** The parent's JSONB system-tag bag; by default `system_tags` beside `parentTags`. */
  parentSystemTags?: ColumnSpec;
};

/** A field name, so an unqualified function argument reads it as is. */
const SYSTEM_TAGS_COLUMN = 'system_tags';

const underscore = (column: string): string => {
  return column.replace(/[A-Z]/g, (letter) => {
    return `_${letter.toLowerCase()}`;
  });
};

/**
 * Sequelize maps a root attribute to its field but splices `$alias.column$`
 * into SQL verbatim, so that form names the underscored field.
 */
export const columnRef = (spec: ColumnSpec): string => {
  if (!spec.alias) return spec.column;
  return `$${spec.alias}.${underscore(spec.column)}$`;
};

/** The column as a SQL expression, for a function argument. */
const columnExpression = (spec: ColumnSpec) => {
  return Sequelize.col(
    spec.alias ? `${spec.alias}.${underscore(spec.column)}` : spec.column
  );
};

/** A glob (`*` any run, `?` one character) as a `LIKE` pattern. */
export const globToLike = (pattern: string): string => {
  return pattern
    .replace(/\\/g, '\\\\')
    .replace(/%/g, '\\%')
    .replace(/_/g, '\\_')
    .replace(/\*/g, '%')
    .replace(/\?/g, '_');
};

const required = (args: {
  columns: RowColumns;
  name: keyof RowColumns;
  filter: RowFilter['kind'];
}): ColumnSpec => {
  const spec = args.columns[args.name];
  if (!spec) {
    throw new Error(
      `a '${args.filter}' filter needs the '${args.name}' column`
    );
  }
  return spec;
};

const TAG_COLUMNS: Record<TagSource, keyof RowColumns> = {
  row: 'tags',
  parent: 'parentTags',
  rowSystem: 'systemTags',
  parentSystem: 'parentSystemTags',
};

/** `columns` with each system-tag bag defaulted beside its tag bag. */
const withSystemTags = (columns: RowColumns): RowColumns => {
  const beside = (spec: ColumnSpec | undefined): ColumnSpec => {
    return { column: SYSTEM_TAGS_COLUMN, alias: spec?.alias };
  };
  return {
    ...columns,
    systemTags: columns.systemTags ?? beside(columns.tags),
    parentSystemTags:
      columns.parentSystemTags ??
      (columns.parentTags && beside(columns.parentTags)),
  };
};

const tagsColumn = (
  columns: RowColumns,
  source: TagSource,
  kind: RowFilter['kind']
) => {
  return required({ columns, name: TAG_COLUMNS[source], filter: kind });
};

/**
 * A `jsonb` containment operand. Sequelize cannot type an object through an
 * association reference, so there it is JSON text Postgres coerces to `jsonb`.
 */
const containmentOperand = (spec: ColumnSpec, key: string, value: string) => {
  const pair = { [key]: value };
  return spec.alias ? JSON.stringify(pair) : pair;
};

/** `false` instead of `NULL` for a row lacking the column, so `NOT` never drops it. */
const present = (spec: ColumnSpec, test: WhereOptions): WhereOptions => {
  return { [Op.and]: [{ [columnRef(spec)]: { [Op.ne]: null } }, test] };
};

type Render = (filter: RowFilter) => WhereOptions;

const renderLeaf = (args: {
  filter: Exclude<RowFilter, { kind: 'all' | 'none' | 'and' | 'or' | 'not' }>;
  columns: RowColumns;
}): WhereOptions => {
  const { filter, columns } = args;
  if (filter.kind === 'id') {
    const spec = required({ columns, name: filter.field, filter: 'id' });
    const ref = columnRef(spec);
    return /[*?]/.test(filter.glob)
      ? { [ref]: { [Op.like]: globToLike(filter.glob) } }
      : { [ref]: filter.glob };
  }
  if (filter.kind === 'path') {
    const spec = required({ columns, name: 'path', filter: 'path' });
    return present(spec, { [columnRef(spec)]: { [Op.regexp]: filter.regex } });
  }
  const spec = tagsColumn(columns, filter.source, filter.kind);
  if (filter.kind === 'tagEquals') {
    return present(spec, {
      [columnRef(spec)]: {
        [Op.contains]: containmentOperand(spec, filter.key, filter.value),
      },
    });
  }
  // An absent key, or no bag at all, reads as '' for the glob, as evaluation does.
  return Sequelize.where(
    Sequelize.fn(
      'COALESCE',
      Sequelize.fn(
        'jsonb_extract_path_text',
        Sequelize.cast(columnExpression(spec), 'jsonb'),
        // A cast, because `Sequelize.fn` doubles each `$` of a bare string.
        Sequelize.cast(filter.key, 'text')
      ),
      ''
    ),
    { [Op.like]: globToLike(filter.pattern) }
  );
};

const FALSE = Sequelize.literal('FALSE');

/**
 * The `where` of a `RowFilter` over `columns`. `none` renders as `FALSE`, so
 * a caller that ignores `hasAccess` still reads no row.
 */
export const toSequelizeWhere = (args: {
  filter: RowFilter;
  columns: RowColumns;
}): WhereOptions => {
  const columns = withSystemTags(args.columns);
  const render: Render = (filter) => {
    switch (filter.kind) {
      case 'all':
        return {};
      case 'none':
        return { [Op.and]: [FALSE] };
      case 'and':
        return { [Op.and]: filter.filters.map(render) };
      case 'or':
        return { [Op.or]: filter.filters.map(render) };
      case 'not':
        // Wrapped so `NOT` applies to a `Sequelize.where` leaf as to an object.
        return { [Op.not]: { [Op.and]: [render(filter.filter)] } };
      default:
        return renderLeaf({ filter, columns });
    }
  };
  return render(args.filter);
};
