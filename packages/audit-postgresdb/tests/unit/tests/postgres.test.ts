import { createAuditor } from '@ttoss/audit';
import { makeAuditEntry, runAuditSinkConformance } from '@ttoss/audit/testing';
import { Pool } from 'pg';
import {
  createAuditTable,
  createPostgresAuditSink,
  dropAuditPartitionsBefore,
  ensureAuditPartitions,
  findAuditEntries,
  findUnconfirmedIntents,
  type PostgresQueryable,
} from 'src/index';

import { startDatabase, uniqueTable } from './database';

jest.setTimeout(120000);

let database: Awaited<ReturnType<typeof startDatabase>>;

beforeAll(async () => {
  database = await startDatabase();
});

afterAll(async () => {
  await database.stop();
});

const UNREACHABLE = 'postgres://audit:audit@127.0.0.1:1/audit';

runAuditSinkConformance<PostgresQueryable>({
  name: 'postgres',
  setup: async () => {
    const table = uniqueTable('conformance');
    await createAuditTable({ client: database.pool, table });
    const unreachable = new Pool({
      connectionString: UNREACHABLE,
      connectionTimeoutMillis: 2000,
    });
    return {
      sink: createPostgresAuditSink({ client: database.pool, table }),
      unavailableSink: createPostgresAuditSink({ client: unreachable, table }),
      readEntries: ({ ids }) => {
        return findAuditEntries({ client: database.pool, table, ids });
      },
      withTransaction: async ({ outcome, fn }) => {
        const client = await database.pool.connect();
        try {
          await client.query('BEGIN');
          await fn(client);
          await client.query(outcome === 'commit' ? 'COMMIT' : 'ROLLBACK');
        } finally {
          client.release();
        }
      },
      teardown: async () => {
        await unreachable.end();
      },
    };
  },
});

describe('schema', () => {
  test('entries are append-only', async () => {
    const table = uniqueTable('immutable');
    await createAuditTable({ client: database.pool, table });
    const entry = makeAuditEntry();
    await createPostgresAuditSink({ client: database.pool, table }).write({
      entries: [entry],
    });

    await expect(
      database.pool.query(`UPDATE ${table} SET action = 'x'`)
    ).rejects.toThrow('append-only');
    await expect(database.pool.query(`DELETE FROM ${table}`)).rejects.toThrow(
      'append-only'
    );
    await expect(
      findAuditEntries({ client: database.pool, table, ids: [entry.id] })
    ).resolves.toEqual([entry]);
  });

  test('createAuditTable is idempotent and works in a schema', async () => {
    const schema = uniqueTable('audit');
    await database.pool.query(`CREATE SCHEMA ${schema}`);
    const table = `${schema}.entries`;
    const now = new Date('2026-12-06T00:00:00Z');

    await createAuditTable({ client: database.pool, table, now, months: 2 });
    await createAuditTable({ client: database.pool, table, now, months: 2 });

    const { rows } = await database.pool.query(
      `SELECT tablename FROM pg_tables WHERE schemaname = $1 ORDER BY tablename`,
      [schema]
    );
    expect(
      rows.map((row) => {
        return row.tablename;
      })
    ).toEqual(['entries', 'entries_p202612', 'entries_p202701']);
  });

  test('an entry whose month has no partition is refused', async () => {
    const table = uniqueTable('unpartitioned');
    await createAuditTable({
      client: database.pool,
      table,
      now: new Date('2026-01-15T00:00:00Z'),
      months: 1,
    });
    const sink = createPostgresAuditSink({ client: database.pool, table });

    await expect(
      sink.write({
        entries: [
          makeAuditEntry({ occurredAt: new Date('2026-02-01T00:00:00Z') }),
        ],
      })
    ).rejects.toThrow('no partition');
  });

  test('ensureAuditPartitions covers months ahead, starting from now by default', async () => {
    const table = uniqueTable('ahead');
    await createAuditTable({ client: database.pool, table, months: 1 });

    const created = await ensureAuditPartitions({
      client: database.pool,
      table,
    });

    expect(created).toHaveLength(3);
    const now = new Date();
    const month = String(now.getUTCMonth() + 1).padStart(2, '0');
    expect(created[0]).toBe(`${table}_p${now.getUTCFullYear()}${month}`);
  });

  test('dropAuditPartitionsBefore drops only months wholly before the cutoff', async () => {
    const table = uniqueTable('retention');
    await createAuditTable({
      client: database.pool,
      table,
      now: new Date('2026-01-01T00:00:00Z'),
      months: 4,
    });
    await database.pool.query(
      `CREATE TABLE ${table}_other PARTITION OF ${table}
         FOR VALUES FROM ('2030-01-01') TO ('2030-02-01')`
    );
    const sink = createPostgresAuditSink({ client: database.pool, table });
    const kept = makeAuditEntry({
      occurredAt: new Date('2026-03-31T23:59:59Z'),
    });
    await sink.write({
      entries: [
        makeAuditEntry({ occurredAt: new Date('2026-01-10T00:00:00Z') }),
        kept,
      ],
    });

    const dropped = await dropAuditPartitionsBefore({
      client: database.pool,
      table,
      before: new Date('2026-03-15T00:00:00Z'),
    });

    expect(dropped).toEqual([`${table}_p202601`, `${table}_p202602`]);
    await expect(
      findAuditEntries({ client: database.pool, table, ids: [kept.id] })
    ).resolves.toEqual([kept]);
  });

  test.each(['Audit', 'a.b.c', 'drop table x;--', ''])(
    'refuses the table name %p',
    async (table) => {
      expect(() => {
        return createPostgresAuditSink({ client: database.pool, table });
      }).toThrow('lowercase identifiers');
    }
  );

  test.each([0, 1.5])('refuses months = %p', async (months) => {
    await expect(
      ensureAuditPartitions({ client: database.pool, table: 'x', months })
    ).rejects.toThrow('months');
  });
});

test('an auditor over the sink group-commits concurrent records', async () => {
  const table = uniqueTable('auditor');
  await createAuditTable({ client: database.pool, table });
  const sink = createPostgresAuditSink({ client: database.pool, table });
  const write = jest.spyOn(sink, 'write');
  const auditor = createAuditor({ sink, maxWaitMs: 5 });

  const entries = await Promise.all(
    Array.from({ length: 50 }, (_, index) => {
      return auditor.record({ action: `documents.${index}` });
    })
  );

  expect(write).toHaveBeenCalledTimes(1);
  const stored = await findAuditEntries({
    client: database.pool,
    table,
    ids: entries.map((entry) => {
      return entry.id;
    }),
  });
  expect(stored).toHaveLength(50);
});

test('the default table is audit_entries', async () => {
  await createAuditTable({ client: database.pool });
  const entry = makeAuditEntry();
  await createPostgresAuditSink({ client: database.pool }).write({
    entries: [entry],
  });
  await expect(
    findAuditEntries({ client: database.pool, ids: [entry.id] })
  ).resolves.toEqual([entry]);
});

describe('intents', () => {
  test('an intent completed by begin and complete is confirmed; one left open is found', async () => {
    const table = uniqueTable('intents');
    await createAuditTable({ client: database.pool, table });
    const auditor = createAuditor({
      sink: createPostgresAuditSink({ client: database.pool, table }),
      maxWaitMs: 0,
    });

    const confirmed = await auditor.begin({ action: 'payments.charge' });
    await confirmed.complete({ outcome: 'success' });
    const open = await auditor.begin({ action: 'emails.send' });

    const unconfirmed = await findUnconfirmedIntents({
      client: database.pool,
      table,
      olderThan: new Date(Date.now() + 60_000),
    });

    expect(unconfirmed).toEqual([open.entry]);
  });

  test('only intents older than the cutoff are listed, oldest first, up to the limit', async () => {
    const table = uniqueTable('cutoff');
    await createAuditTable({ client: database.pool, table });
    const sink = createPostgresAuditSink({ client: database.pool, table });
    const at = (iso: string) => {
      return makeAuditEntry({ outcome: 'pending', occurredAt: new Date(iso) });
    };
    const oldest = at(`${new Date().toISOString().slice(0, 7)}-01T00:00:01Z`);
    const older = at(`${new Date().toISOString().slice(0, 7)}-01T00:00:02Z`);
    const recent = makeAuditEntry({ outcome: 'pending' });
    const plain = makeAuditEntry({ occurredAt: oldest.occurredAt });
    await sink.write({ entries: [older, recent, oldest, plain] });

    const listed = await findUnconfirmedIntents({
      client: database.pool,
      table,
      olderThan: new Date(older.occurredAt.getTime() + 1),
    });
    const limited = await findUnconfirmedIntents({
      client: database.pool,
      table,
      olderThan: new Date(older.occurredAt.getTime() + 1),
      limit: 1,
    });

    expect(listed).toEqual([oldest, older]);
    expect(limited).toEqual([oldest]);
  });

  test.each([0, 2.5])('refuses limit = %p', async (limit) => {
    await expect(
      findUnconfirmedIntents({
        client: database.pool,
        olderThan: new Date(),
        limit,
      })
    ).rejects.toThrow('limit');
  });
});
