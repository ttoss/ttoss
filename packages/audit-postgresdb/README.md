# @ttoss/audit-postgresdb

Postgres sink for [`@ttoss/audit`](https://ttoss.dev/docs/modules/packages/audit): a partitioned, append-only table, written in batches or inside the application's transaction.

## Installation

```bash
pnpm add @ttoss/audit @ttoss/audit-postgresdb pg
```

## Usage

```ts
import { createAuditor } from '@ttoss/audit';
import {
  createAuditTable,
  createPostgresAuditSink,
  ensureAuditPartitions,
} from '@ttoss/audit-postgresdb';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

await createAuditTable({ client: pool }); // from a migration or one process
const auditor = createAuditor({
  sink: createPostgresAuditSink({ client: pool }),
});
```

`client` is anything with `query(text, values)` returning `{ rows }`: a `pg` `Pool`, `Client` or `PoolClient`. With Sequelize:

```ts
const client = {
  query: async (text: string, values?: unknown[]) => {
    const [rows] = await sequelize.query(text, { bind: values, transaction });
    return { rows };
  },
};
```

`table` (default `audit_entries`) takes `name` or `schema.name`, lowercase identifiers only.

## Table

- Partitioned by month (UTC) on `occurred_at`; primary key `(id, occurred_at)`.
- Indexed by `(actor_type, actor_id, occurred_at)`, `(resource_type, resource_id, occurred_at)` and `intent_id`.
- `UPDATE` and `DELETE` raise `audit entries are append-only`.

## Partitions and retention

An entry whose month has no partition is refused, so the request recording it fails rather than losing it. Create partitions ahead, e.g. daily:

```ts
await ensureAuditPartitions({ client: pool, months: 3 }); // this month and the next two
```

Retention drops whole months:

```ts
await dropAuditPartitionsBefore({
  client: pool,
  before: new Date('2026-01-01'),
});
```

## Unconfirmed intents

An intent (`auditor.begin`) whose result was never stored is an action whose outcome the log does not know. List them, oldest first, to reconcile:

```ts
const unconfirmed = await findUnconfirmedIntents({
  client: pool,
  olderThan: new Date(Date.now() - 15 * 60_000),
  limit: 100,
});
```

## Reading

```ts
const entries = await findAuditEntries({ client: pool, ids: ['…'] });
```

## Tests

The suite runs against `TEST_DATABASE_URL` when set, else a Postgres testcontainer.
