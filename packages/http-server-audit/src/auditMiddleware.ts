import { randomUUID } from 'node:crypto';

import {
  type AuditActor,
  type AuditFinalOutcome,
  type Auditor,
  type AuditResource,
  runWithAuditContext,
} from '@ttoss/audit';
import type { Context, Middleware, Next } from '@ttoss/http-server';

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
  auditor: Pick<Auditor<never>, 'record' | 'begin'>;
  /** Methods with effects, recorded as intent and result. Default `POST`, `PUT`, `PATCH`, `DELETE`. */
  methods?: string[];
  /** Default: `{ type: 'user', id }` from `ctx.state.user.id`, else `null`. */
  resolveActor?: (ctx: Context) => AuditActor | null;
  /** Default: `"<METHOD> <route pattern>"`, or the path when no route matched. */
  resolveAction?: (ctx: Context) => string;
  /** Read and echoed back. Default `x-request-id`. */
  requestIdHeader?: string;
};

const DEFAULT_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE'];
const RETRY_AFTER_SECONDS = '1';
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

const outcomeOf = (status: number): AuditFinalOutcome => {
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

type Resolved = {
  auditor: AuditMiddlewareOptions['auditor'];
  resolveActor: (ctx: Context) => AuditActor | null;
  resolveAction: (ctx: Context) => string;
};

const unavailable = (ctx: Context, cause: unknown): never => {
  return ctx.throw(503, 'The audit log is unavailable', {
    code: 'AUDIT_UNAVAILABLE',
    cause,
    headers: { 'Retry-After': RETRY_AFTER_SECONDS },
  });
};

const resultOf = (args: {
  resolved: Resolved;
  ctx: Context;
  status: number;
}) => {
  const { ctx, resolved, status } = args;
  const state: AuditState | undefined = ctx.state.audit;
  return {
    action: state?.action ?? resolved.resolveAction(ctx),
    outcome: outcomeOf(status),
    actor: resolved.resolveActor(ctx),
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
  };
};

/** A method with effects: intent before the route, result after it. */
const auditEffect = async (args: {
  resolved: Resolved;
  ctx: Context;
  next: Next;
}): Promise<void> => {
  const { ctx, resolved } = args;
  const intent = await resolved.auditor
    .begin({
      action: `${ctx.method} ${ctx.path}`,
      metadata: { http: { method: ctx.method, path: ctx.path } },
    })
    .catch((error: unknown) => {
      return unavailable(ctx, error);
    });
  try {
    await args.next();
  } catch (error) {
    await intent.complete(resultOf({ resolved, ctx, status: statusOf(error) }));
    throw error;
  }
  await intent.complete(resultOf({ resolved, ctx, status: ctx.status }));
};

/** Any other method has no effect: recorded after, only when the route asks. */
const auditRead = async (args: {
  resolved: Resolved;
  ctx: Context;
  next: Next;
}): Promise<void> => {
  const { ctx, resolved } = args;
  const record = async (status: number): Promise<void> => {
    if (!ctx.state.audit) {
      return;
    }
    await resolved.auditor
      .record(resultOf({ resolved, ctx, status }))
      .catch((error: unknown) => {
        return unavailable(ctx, error);
      });
  };
  try {
    await args.next();
  } catch (error) {
    await record(statusOf(error));
    throw error;
  }
  await record(ctx.status);
};

/**
 * A request with effects records an intent before the route runs (`503` and
 * the route skipped when it cannot be stored) and its result after. Mount it
 * before authentication so refusals are recorded too.
 */
export const auditMiddleware = (
  options: AuditMiddlewareOptions
): Middleware => {
  const methods = new Set(
    (options.methods ?? DEFAULT_METHODS).map((method) => {
      return method.toUpperCase();
    })
  );
  const resolved: Resolved = {
    auditor: options.auditor,
    resolveActor: options.resolveActor ?? defaultResolveActor,
    resolveAction: options.resolveAction ?? defaultResolveAction,
  };
  const requestIdHeader = options.requestIdHeader ?? 'x-request-id';

  return async (ctx, next) => {
    const presented = ctx.get(requestIdHeader);
    const requestId = REQUEST_ID.test(presented) ? presented : randomUUID();
    ctx.set(requestIdHeader, requestId);

    await runWithAuditContext({
      context: {
        getActor: () => {
          return resolved.resolveActor(ctx);
        },
        requestId,
        ip: ctx.ip,
        userAgent: ctx.get('user-agent') || null,
      },
      fn: () => {
        return methods.has(ctx.method)
          ? auditEffect({ resolved, ctx, next })
          : auditRead({ resolved, ctx, next });
      },
    });
  };
};
