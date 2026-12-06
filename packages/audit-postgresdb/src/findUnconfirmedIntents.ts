import type { AuditEntry } from '@ttoss/audit';

import { toAuditEntry } from './findAuditEntries';
import { parseAuditTable } from './table';
import type { PostgresQueryable } from './types';

/**
 * Intents older than `olderThan` that no result entry completes, oldest first:
 * actions whose outcome the log does not know and someone must reconcile.
 */
export const findUnconfirmedIntents = async (args: {
  client: PostgresQueryable;
  table?: string;
  olderThan: Date;
  /** Default 100. */
  limit?: number;
}): Promise<AuditEntry[]> => {
  const table = parseAuditTable(args.table);
  const limit = args.limit ?? 100;
  if (!Number.isInteger(limit) || limit < 1) {
    throw new TypeError('limit must be an integer >= 1');
  }
  const { rows } = await args.client.query(
    `SELECT intent.* FROM ${table.qualified} AS intent
      WHERE intent.outcome = 'pending'
        AND intent.occurred_at < $1
        AND NOT EXISTS (
          SELECT 1 FROM ${table.qualified} AS result
           WHERE result.intent_id = intent.id
        )
      ORDER BY intent.occurred_at, intent.id
      LIMIT $2`,
    [args.olderThan.toISOString(), limit]
  );
  return rows.map(toAuditEntry);
};
