import type { AuditEntry, AuditOutcome } from '@ttoss/audit';

import { parseAuditTable } from './table';
import type { PostgresQueryable } from './types';

const reference = (type: unknown, id: unknown) => {
  return type === null || id === null
    ? null
    : { type: String(type), id: String(id) };
};

const text = (value: unknown): string | null => {
  return value === null ? null : String(value);
};

export const toAuditEntry = (row: Record<string, unknown>): AuditEntry => {
  return {
    id: String(row.id),
    occurredAt: new Date(row.occurred_at as string | Date),
    action: String(row.action),
    outcome: row.outcome as AuditOutcome,
    actor: reference(row.actor_type, row.actor_id),
    resource: reference(row.resource_type, row.resource_id),
    requestId: text(row.request_id),
    ip: text(row.ip),
    userAgent: text(row.user_agent),
    metadata: (row.metadata ?? null) as Record<string, unknown> | null,
    intentId: text(row.intent_id),
  };
};

/** Reads stored entries by id, in no particular order. */
export const findAuditEntries = async (args: {
  client: PostgresQueryable;
  table?: string;
  ids: string[];
}): Promise<AuditEntry[]> => {
  const table = parseAuditTable(args.table);
  const { rows } = await args.client.query(
    `SELECT * FROM ${table.qualified} WHERE id = ANY($1::text[])`,
    [args.ids]
  );
  return rows.map(toAuditEntry);
};
