import {
  addMonths,
  parseAuditTable,
  partitionTable,
  startOfMonth,
} from './table';
import type { PostgresQueryable } from './types';

const positiveInteger = (args: { name: string; value: number }): void => {
  if (!Number.isInteger(args.value) || args.value < 1) {
    throw new TypeError(`${args.name} must be an integer >= 1`);
  }
};

/**
 * Creates monthly partitions (UTC) from the month of `from` through the next
 * `months - 1`. Idempotent. An entry whose month has no partition is refused,
 * so run it ahead of time, e.g. daily.
 */
export const ensureAuditPartitions = async (args: {
  client: PostgresQueryable;
  table?: string;
  from?: Date;
  months?: number;
}): Promise<string[]> => {
  const table = parseAuditTable(args.table);
  const months = args.months ?? 3;
  positiveInteger({ name: 'months', value: months });
  const first = startOfMonth(args.from ?? new Date());
  const created: string[] = [];

  for (let offset = 0; offset < months; offset += 1) {
    const month = addMonths({ month: first, months: offset });
    const next = addMonths({ month, months: 1 });
    const partition = partitionTable({ table, month });
    await args.client.query(
      `CREATE TABLE IF NOT EXISTS ${partition.qualified} PARTITION OF ${table.qualified}
         FOR VALUES FROM ('${month.toISOString()}') TO ('${next.toISOString()}')`
    );
    created.push(partition.name);
  }
  return created;
};

/**
 * Creates the partitioned, append-only table and its first partitions.
 * Idempotent; run it from a migration or at boot from a single process.
 */
export const createAuditTable = async (args: {
  client: PostgresQueryable;
  table?: string;
  /** Partitions to create, starting with the current month. Default 3. */
  months?: number;
  now?: Date;
}): Promise<void> => {
  const table = parseAuditTable(args.table);
  const guard = table.schema
    ? `"${table.schema}"."${table.name}_append_only"`
    : `"${table.name}_append_only"`;

  await args.client.query(
    `CREATE TABLE IF NOT EXISTS ${table.qualified} (
       id text NOT NULL,
       occurred_at timestamptz NOT NULL,
       action text NOT NULL,
       outcome text NOT NULL CHECK (outcome IN ('pending', 'success', 'failure', 'denied')),
       actor_type text,
       actor_id text,
       resource_type text,
       resource_id text,
       request_id text,
       ip text,
       user_agent text,
       metadata jsonb,
       intent_id text,
       PRIMARY KEY (id, occurred_at)
     ) PARTITION BY RANGE (occurred_at)`
  );
  await args.client.query(
    `CREATE INDEX IF NOT EXISTS "${table.name}_actor_idx"
       ON ${table.qualified} (actor_type, actor_id, occurred_at)`
  );
  await args.client.query(
    `CREATE INDEX IF NOT EXISTS "${table.name}_resource_idx"
       ON ${table.qualified} (resource_type, resource_id, occurred_at)`
  );
  await args.client.query(
    `CREATE INDEX IF NOT EXISTS "${table.name}_intent_idx"
       ON ${table.qualified} (intent_id) WHERE intent_id IS NOT NULL`
  );
  // Entries are immutable. Retention drops whole partitions, which row
  // triggers do not see.
  await args.client.query(
    `CREATE OR REPLACE FUNCTION ${guard}() RETURNS trigger LANGUAGE plpgsql AS $$
     BEGIN
       RAISE EXCEPTION 'audit entries are append-only' USING ERRCODE = 'insufficient_privilege';
     END
     $$`
  );
  await args.client.query(
    `CREATE OR REPLACE TRIGGER "${table.name}_append_only"
       BEFORE UPDATE OR DELETE ON ${table.qualified}
       FOR EACH ROW EXECUTE FUNCTION ${guard}()`
  );
  await ensureAuditPartitions({
    client: args.client,
    table: args.table,
    from: args.now,
    months: args.months,
  });
};

/**
 * Drops every monthly partition whose entries are all older than `before`, and
 * returns their names. The retention path: entries are never deleted one by one.
 */
export const dropAuditPartitionsBefore = async (args: {
  client: PostgresQueryable;
  table?: string;
  before: Date;
}): Promise<string[]> => {
  const table = parseAuditTable(args.table);
  const { rows } = await args.client.query(
    `SELECT child.relname AS name
       FROM pg_inherits
       JOIN pg_class child ON child.oid = pg_inherits.inhrelid
      WHERE pg_inherits.inhparent = $1::regclass`,
    [table.qualified]
  );
  const pattern = new RegExp(`^${table.name}_p(\\d{4})(\\d{2})$`);
  const dropped: string[] = [];

  for (const row of rows) {
    const match = pattern.exec(String(row.name));
    if (!match) {
      continue;
    }
    const month = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 1));
    if (addMonths({ month, months: 1 }).getTime() > args.before.getTime()) {
      continue;
    }
    const partition = partitionTable({ table, month });
    await args.client.query(`DROP TABLE ${partition.qualified}`);
    dropped.push(partition.name);
  }
  return dropped.sort();
};
