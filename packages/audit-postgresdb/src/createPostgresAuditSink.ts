import type { AuditEntry, AuditSink } from '@ttoss/audit';

import { parseAuditTable } from './table';
import type { PostgresQueryable } from './types';

const COLUMNS = `id text, occurred_at timestamptz, action text, outcome text,
  actor_type text, actor_id text, resource_type text, resource_id text,
  request_id text, ip text, user_agent text, metadata jsonb, intent_id text`;

const toRecord = (entry: AuditEntry) => {
  return {
    id: entry.id,
    occurred_at: entry.occurredAt.toISOString(),
    action: entry.action,
    outcome: entry.outcome,
    actor_type: entry.actor?.type ?? null,
    actor_id: entry.actor?.id ?? null,
    resource_type: entry.resource?.type ?? null,
    resource_id: entry.resource?.id ?? null,
    request_id: entry.requestId,
    ip: entry.ip,
    user_agent: entry.userAgent,
    metadata: entry.metadata,
    intent_id: entry.intentId,
  };
};

/**
 * Stores entries in the table `createAuditTable` made. A batch is one
 * statement, so it is stored whole or not at all.
 */
export const createPostgresAuditSink = (args: {
  client: PostgresQueryable;
  table?: string;
}): AuditSink<PostgresQueryable> => {
  const table = parseAuditTable(args.table);
  const sql = `INSERT INTO ${table.qualified}
    (id, occurred_at, action, outcome, actor_type, actor_id, resource_type,
     resource_id, request_id, ip, user_agent, metadata, intent_id)
    SELECT id, occurred_at, action, outcome, actor_type, actor_id, resource_type,
           resource_id, request_id, ip, user_agent, NULLIF(metadata, 'null'::jsonb), intent_id
      FROM jsonb_to_recordset($1::jsonb) AS entry(${COLUMNS})`;

  const insert = async (client: PostgresQueryable, entries: AuditEntry[]) => {
    if (entries.length === 0) {
      return;
    }
    await client.query(sql, [JSON.stringify(entries.map(toRecord))]);
  };

  return {
    write: ({ entries }) => {
      return insert(args.client, entries);
    },
    writeInTransaction: ({ transaction, entries }) => {
      return insert(transaction, entries);
    },
  };
};
