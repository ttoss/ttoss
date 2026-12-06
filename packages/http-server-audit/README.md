# @ttoss/http-server-audit

Audit middleware for [`@ttoss/http-server`](../http-server). Each audited request is recorded through [`@ttoss/audit`](../audit), and its response waits until the entry is stored; when it cannot be stored, the response is `503`.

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
app.use(authMiddleware({ strategies: ['jwt'], jwt: { secret } }));
app.use(router.routes());
```

## What is recorded

- Every `POST`, `PUT`, `PATCH` and `DELETE`, and any request whose route sets `ctx.state.audit`.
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

A route that calls `auditor.recordInTransaction` inside the scope gets the request's actor, request id, IP and user agent filled in, and the middleware does not record the request again. If the request then fails, the failure is still recorded.

## Options

| Option            | Default                                   |
| ----------------- | ----------------------------------------- |
| `auditor`         | required                                  |
| `methods`         | `['POST', 'PUT', 'PATCH', 'DELETE']`      |
| `resolveActor`    | `{ type: 'user', id: ctx.state.user.id }` |
| `resolveAction`   | `"<METHOD> <route pattern or path>"`      |
| `requestIdHeader` | `x-request-id`                            |
