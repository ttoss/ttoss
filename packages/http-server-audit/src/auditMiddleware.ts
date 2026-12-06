import { randomUUID } from 'node:crypto';

import {
  type AuditActor,
  type Auditor,
  type AuditOutcome,
  type AuditResource,
  getExplicitRecordCount,
  runWithAuditContext,
} from '@ttoss/audit';
import type { Context, Middleware } from '@ttoss/http-server';

/**
 * What a route sets on `ctx.state.audit`. Setting it also records a request
 * whose method `methods` leaves out, such as a sensitive read.
 */
export type AuditState = {
  action?: string;
  resource?: AuditResource | null;
  metadata?: Record<string, unknown>;
};

export type AuditMiddlewareOptions = {
  auditor: Pick<Auditor<never>, 'record'>;
  /** Methods recorded on every request. Default `POST`, `PUT`, `PATCH`, `DELETE`. */
  methods?: string[];
  /** Default: `{ type: 'user', id }` from `ctx.state.user.id`, else `null`. */
  resolveActor?: (ctx: Context) => AuditActor | null;
  /** Default: `"<METHOD> <route pattern>"`, or the path when no route matched. */
  resolveAction?: (ctx: Context) => string;
  /** Read and echoed back. Default `x-request-id`. */
  requestIdHeader?: string;
};

const DEFAULT_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE'];
const REQUEST_ID = /^[A-Za-z0-9._:-]{1,128}$/;

const defaultResolveActor = (ctx: Context): AuditActor | null => {
  const user: unknown = ctx.state.user;
  if (typeof user === 'object' && user !== null && 'id' in user) {
    const { id } = user;
    if (typeof id === 'string' && id !== '') {
      return { type: 'user', id };
    }
  }
  return null;
};

const matchedRoute = (ctx: Context): string | null => {
  const route: unknown = ctx._matchedRoute;
  return typeof route === 'string' ? route : null;
};

const defaultResolveAction = (ctx: Context): string => {
  return `${ctx.method} ${matchedRoute(ctx) ?? ctx.path}`;
};

const outcomeOf = (status: number): AuditOutcome => {
  if (status === 401 || status === 403) {
    return 'denied';
  }
  return status < 400 ? 'success' : 'failure';
};

const statusOf = (error: unknown): number => {
  if (typeof error === 'object' && error !== null) {
    const { status, statusCode } = error as {
      status?: unknown;
      statusCode?: unknown;
    };
    const value = status ?? statusCode;
    if (typeof value === 'number' && value >= 400 && value < 600) {
      return value;
    }
  }
  return 500;
};

/**
 * Records one entry per audited request and holds the response until it is
 * stored; when it cannot be stored, the response is `503`. Mount it before
 * authentication so refusals are recorded too.
 */
export const auditMiddleware = (
  options: AuditMiddlewareOptions
): Middleware => {
  const methods = new Set(
    (options.methods ?? DEFAULT_METHODS).map((method) => {
      return method.toUpperCase();
    })
  );
  const resolveActor = options.resolveActor ?? defaultResolveActor;
  const resolveAction = options.resolveAction ?? defaultResolveAction;
  const requestIdHeader = options.requestIdHeader ?? 'x-request-id';

  return async (ctx, next) => {
    const presented = ctx.get(requestIdHeader);
    const requestId = REQUEST_ID.test(presented) ? presented : randomUUID();
    ctx.set(requestIdHeader, requestId);

    const record = async (status: number): Promise<void> => {
      const state: AuditState | undefined = ctx.state.audit;
      if (!state && !methods.has(ctx.method)) {
        return;
      }
      try {
        await options.auditor.record({
          action: state?.action ?? resolveAction(ctx),
          outcome: outcomeOf(status),
          resource: state?.resource ?? null,
          metadata: {
            ...state?.metadata,
            http: {
              method: ctx.method,
              path: ctx.path,
              route: matchedRoute(ctx),
              status,
            },
          },
        });
      } catch (error) {
        ctx.throw(503, 'The audit log is unavailable', {
          code: 'AUDIT_UNAVAILABLE',
          cause: error,
        });
      }
    };

    await runWithAuditContext({
      context: {
        getActor: () => {
          return resolveActor(ctx);
        },
        requestId,
        ip: ctx.ip,
        userAgent: ctx.get('user-agent') || null,
      },
      fn: async () => {
        try {
          await next();
        } catch (error) {
          // A failed request is recorded even when the route recorded inside a
          // transaction: that transaction may have rolled back.
          await record(statusOf(error));
          throw error;
        }
        if (getExplicitRecordCount() === 0) {
          await record(ctx.status);
        }
      },
    });
  };
};
