# @ttoss/http-server-audit

Audit middleware for [`@ttoss/http-server`](https://ttoss.dev/docs/modules/packages/http-server), recording through [`@ttoss/audit`](https://ttoss.dev/docs/modules/packages/audit). A request with effects records an intent before its route runs and its result after, so no entry is lost and no effect is reported as failed because of auditing.

## Installation

```bash
pnpm add @ttoss/audit @ttoss/http-server-audit
```

## Usage

Mount it before authentication, so refusals are recorded too:

```ts
import { createAuditor } from '@ttoss/audit';
import { createPostgresAuditSink } from '@ttoss/audit-postgresdb';
import { App, Router } from '@ttoss/http-server';
import { authMiddleware } from '@ttoss/http-server-auth';
import { auditMiddleware } from '@ttoss/http-server-audit';

const auditor = createAuditor({
  sink: createPostgresAuditSink({ client: pool }),
});

const app = new App();
app.use(auditMiddleware({ auditor }));
app.use(
  authMiddleware({ strategies: ['jwt'], jwt: { secret, audience, issuer } })
);
app.use(router.routes());
```

## What is recorded

`POST`, `PUT`, `PATCH` and `DELETE` (the `methods` option) have effects:

1. Before the route: an intent (`outcome: 'pending'`, `action` `"<METHOD> <path>"`). When it cannot be stored, the response is `503` with `Retry-After` and the route does not run, so a retry is safe.
2. After the route, success or error: the result, linked by `intentId`. When it cannot be stored, the response keeps the route's outcome; the auditor retries and the intent stays unconfirmed (see `@ttoss/audit`, Intent and result).

Any other method has no effect. It is recorded once, after the route, only when the route sets `ctx.state.audit`, and answers `503` when that entry cannot be stored.

The result entry carries:

- `action`: `"<METHOD> <route pattern>"`, e.g. `DELETE /documents/:id`.
- `outcome`: `success` below `400`, `denied` for `401` and `403`, `failure` otherwise.
- `actor`: `{ type: 'user', id }` from `ctx.state.user.id`.
- `requestId` (from `x-request-id` when valid, else generated, and echoed back), `ip`, `userAgent`.
- `metadata.http`: `method`, `path`, `route`, `status`.

A route names the resource or action:

```ts
router.delete('/documents/:id', async (ctx) => {
  ctx.state.audit = {
    action: 'documents.delete',
    resource: { type: 'document', id: ctx.params.id },
  };
  // …
});
```

## In the same transaction

A route that calls `auditor.recordInTransaction` inside the scope gets the request's actor, request id, IP and user agent filled in. Its entry is stored between the request's intent and result.

## Options

| Option            | Default                                                             |
| ----------------- | ------------------------------------------------------------------- |
| `auditor`         | required                                                            |
| `methods`         | `['POST', 'PUT', 'PATCH', 'DELETE']`: recorded as intent and result |
| `resolveActor`    | `{ type: 'user', id: ctx.state.user.id }`                           |
| `resolveAction`   | `"<METHOD> <route pattern or path>"`                                |
| `requestIdHeader` | `x-request-id`                                                      |
