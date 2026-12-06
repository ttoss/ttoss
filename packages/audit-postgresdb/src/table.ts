const IDENTIFIER = /^[a-z_][a-z0-9_]{0,48}$/;

export const DEFAULT_TABLE = 'audit_entries';

export type AuditTable = {
  /** `"schema"."name"` or `"name"`, ready for SQL. */
  qualified: string;
  schema: string | null;
  name: string;
};

/**
 * Accepts `name` or `schema.name` of lowercase identifiers only, so every name
 * the package interpolates into SQL is one it validated.
 */
export const parseAuditTable = (table: string = DEFAULT_TABLE): AuditTable => {
  const parts = table.split('.');
  if (
    parts.length > 2 ||
    !parts.every((part) => {
      return IDENTIFIER.test(part);
    })
  ) {
    throw new TypeError(
      `table must be "name" or "schema.name" of lowercase identifiers, got "${table}"`
    );
  }
  const name = parts[parts.length - 1];
  const schema = parts.length === 2 ? parts[0] : null;
  return {
    qualified: parts
      .map((part) => {
        return `"${part}"`;
      })
      .join('.'),
    schema,
    name,
  };
};

/** A partition's table, in the parent's schema. */
export const partitionTable = (args: {
  table: AuditTable;
  month: Date;
}): { qualified: string; name: string } => {
  const year = args.month.getUTCFullYear();
  const month = String(args.month.getUTCMonth() + 1).padStart(2, '0');
  const name = `${args.table.name}_p${year}${month}`;
  return {
    name,
    qualified: args.table.schema
      ? `"${args.table.schema}"."${name}"`
      : `"${name}"`,
  };
};

export const startOfMonth = (date: Date): Date => {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
};

export const addMonths = (args: { month: Date; months: number }): Date => {
  return new Date(
    Date.UTC(
      args.month.getUTCFullYear(),
      args.month.getUTCMonth() + args.months,
      1
    )
  );
};
