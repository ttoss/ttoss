# @ttoss/audit

Durable audit log for Node.js: the entry shape, group commit and the contract every storage adapter (sink) meets. An entry is either stored or the call that records it fails; nothing is buffered and dropped.

## Installation

```bash
pnpm add @ttoss/audit
```

Adapters: [`@ttoss/audit-postgresdb`](https://ttoss.dev/docs/modules/packages/audit-postgresdb). HTTP: [`@ttoss/http-server-audit`](https://ttoss.dev/docs/modules/packages/http-server-audit).

## Recording

```ts
import { createAuditor } from '@ttoss/audit';
import { createPostgresAuditSink } from '@ttoss/audit-postgresdb';

const auditor = createAuditor({
  sink: createPostgresAuditSink({ client: pool }),
});

await auditor.record({
  action: 'documents.delete',
  actor: { type: 'user', id: 'usr_1' },
  resource: { type: 'document', id: 'doc_1' },
});
```

`record` resolves once the sink stored the entry and rejects with an `AuditError` otherwise. Do not report success to the caller when it rejects.

Concurrent calls share one `sink.write` (group commit):

| Option         | Default  | Meaning                                                       |
| -------------- | -------- | ------------------------------------------------------------- |
| `maxBatchSize` | `100`    | Entries per write                                             |
| `maxWaitMs`    | `2`      | How long an entry waits for others to share its write         |
| `maxPending`   | `10_000` | Entries queued or in flight; past it `record` rejects at once |

Call `auditor.close()` on shutdown: it refuses new entries and settles the queued ones.

## In the same transaction as the change

When the sink shares a transaction with the application, record inside it, so the entry and the change commit or roll back together:

```ts
const client = await pool.connect();
await client.query('BEGIN');
await client.query('DELETE FROM documents WHERE id = $1', ['doc_1']);
await auditor.recordInTransaction({
  transaction: client,
  action: 'documents.delete',
  resource: { type: 'document', id: 'doc_1' },
});
await client.query('COMMIT');
```

This is the only mode that cannot leave a change without its entry. `record` stores the entry before the response, but after the change commits.

## Intent and result

When the store is not the application's database, or the effect is outside it (an email, a payment, a call to another service), record an intent before the effect and its result after:

```ts
const intent = await auditor.begin({
  action: 'payments.charge',
  resource: { type: 'invoice', id: 'inv_1' },
});
// begin rejected? The charge never ran: answer 503 and let the caller retry.

const charge = await payments.charge(invoice);

await intent.complete({
  outcome: 'success',
  metadata: { chargeId: charge.id },
});
```

- `begin` stores an entry with `outcome: 'pending'` and rejects like `record`.
- `complete` stores the result with `intentId` set to the intent's `id`. It never rejects: the effect already happened, so it retries (`completionAttempts`, default 5, from `completionRetryMs`, default 100 ms, doubling) and then calls `onCompletionFailure` (default: a process warning with code `AUDIT_COMPLETION_FAILED`).
- Fields `complete` leaves out are copied from the intent.
- An intent no result completes is an action whose outcome the log does not know: find them with the sink's query (Postgres: `findUnconfirmedIntents`) and reconcile.

## Context

Entries recorded inside `runWithAuditContext` inherit its actor, request id, IP and user agent, across awaits. A field left `undefined` in `record` inherits; an explicit `null` overrides.

```ts
import { runWithAuditContext } from '@ttoss/audit';

await runWithAuditContext({
  context: { getActor: () => currentActor(), requestId: job.id },
  fn: () => processJob(job),
});
```

## Good practices

- **Record before the effect, never after.** An action whose effect cannot be undone (an email, a payment, a call to another service) records its intent first with `begin`. If it rejects, the action has not run, so retrying it is safe.
- **Never report an action as failed because auditing failed after its effect.** The caller would retry and repeat the effect. `complete` never rejects for this reason.
- **Reconcile unconfirmed intents** on a schedule: each is an action whose outcome the log does not know.
- **Record a change to your own database with `recordInTransaction`**, so an entry that cannot be stored rolls the change back.
- **Let refusals and reads fail too**: retrying them has no side effect.
- **Answer an audit failure with `503` and `Retry-After`**, as `@ttoss/http-server-audit` does, so clients back off instead of retrying at once.
- **Provision the store ahead and alert on failures.** With Postgres, run `ensureAuditPartitions` on a schedule: an entry whose month has no partition fails its request.

## Entry

| Field        | Type                                                                     |
| ------------ | ------------------------------------------------------------------------ |
| `id`         | `string` (UUID by default)                                               |
| `occurredAt` | `Date`                                                                   |
| `action`     | `string`                                                                 |
| `outcome`    | `'pending' \| 'success' \| 'failure' \| 'denied'` (`pending`: an intent) |
| `actor`      | `{ type, id } \| null`                                                   |
| `resource`   | `{ type, id } \| null`                                                   |
| `requestId`  | `string \| null`                                                         |
| `ip`         | `string \| null`                                                         |
| `userAgent`  | `string \| null`                                                         |
| `metadata`   | plain object `\| null`                                                   |
| `intentId`   | on a result, the intent's `id`; else `null`                              |

## Errors

`AuditError.code`: `AUDIT_WRITE_FAILED`, `AUDIT_BACKPRESSURE`, `AUDIT_CLOSED`, `AUDIT_INVALID_ENTRY`, `AUDIT_NOT_TRANSACTIONAL`.

## Writing a sink

```ts
type AuditSink<Transaction = never> = {
  write: (args: { entries: AuditEntry[] }) => Promise<void>;
  writeInTransaction?: (args: {
    transaction: Transaction;
    entries: AuditEntry[];
  }) => Promise<void>;
};
```

`write` stores the batch atomically, resolves only once it is durable, and never overwrites a stored entry. Prove it with the conformance suite (jest):

```ts
import { runAuditSinkConformance } from '@ttoss/audit/testing';

runAuditSinkConformance({
  name: 'my store',
  setup: async () => ({
    sink, // over a real store
    readEntries, // reads back from the store, by id
    unavailableSink, // same kind, store unreachable
    withTransaction, // required when the sink has writeInTransaction
    teardown,
  }),
});
```

`createMemoryAuditSink` from `@ttoss/audit/testing` is an in-process sink for application tests; it is not durable.
