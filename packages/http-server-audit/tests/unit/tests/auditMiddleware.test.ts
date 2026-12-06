import {
  type AuditEntry,
  type AuditSink,
  createAuditor,
  type CreateAuditorOptions,
} from '@ttoss/audit';
import {
  createMemoryAuditSink,
  type MemoryAuditTransaction,
} from '@ttoss/audit/testing';
import { App, type Middleware, Router } from '@ttoss/http-server';
import { auditMiddleware, type AuditMiddlewareOptions } from 'src/index';
import request from 'supertest';

const authenticate: Middleware = async (ctx, next) => {
  const user = ctx.get('x-user');
  if (user === 'blocked') {
    ctx.throw(403, 'Forbidden');
  }
  if (user) {
    ctx.state.user = { id: user };
  }
  await next();
};

/** Fails writes of intents, results, or both, and stores the rest. */
const failingSink = (args: { intents?: boolean; results?: boolean }) => {
  const memory = createMemoryAuditSink();
  const sink: AuditSink<MemoryAuditTransaction> = {
    write: async ({ entries }) => {
      const failing = entries.some((entry: AuditEntry) => {
        return entry.intentId === null
          ? Boolean(args.intents)
          : Boolean(args.results);
      });
      if (failing) {
        throw new Error('database down');
      }
      return memory.write({ entries });
    },
  };
  return { sink, memory };
};

const setup = (
  args: {
    sink?: AuditSink<MemoryAuditTransaction>;
    memory?: ReturnType<typeof createMemoryAuditSink>;
    options?: Partial<AuditMiddlewareOptions>;
    auditorOptions?: Partial<CreateAuditorOptions<MemoryAuditTransaction>>;
  } = {}
) => {
  const memory = args.memory ?? createMemoryAuditSink();
  const sink = args.sink ?? memory;
  const auditor = createAuditor<MemoryAuditTransaction>({
    sink,
    maxWaitMs: 0,
    completionRetryMs: 0,
    ...args.auditorOptions,
  });
  const effects: string[] = [];
  const app = new App();
  app.silent = true;
  const router = new Router();

  router.post('/documents/:id', (ctx) => {
    effects.push(`create ${ctx.params.id}`);
    ctx.state.audit = {
      resource: { type: 'document', id: ctx.params.id },
      metadata: { reason: 'edit' },
    };
    ctx.status = 201;
    ctx.body = { ok: true };
  });
  router.get('/documents/:id', (ctx) => {
    ctx.body = { id: ctx.params.id };
  });
  router.get('/secrets/:id', (ctx) => {
    ctx.state.audit = {
      action: 'secrets.read',
      resource: { type: 'secret', id: ctx.params.id },
    };
    ctx.body = { id: ctx.params.id };
  });
  router.get('/broken', (ctx) => {
    ctx.state.audit = { action: 'reports.read' };
    throw new Error('read failed');
  });
  router.delete('/documents/:id', async (ctx) => {
    const transaction: MemoryAuditTransaction = { entries: [] };
    await auditor.recordInTransaction({
      transaction,
      action: 'documents.delete',
      resource: { type: 'document', id: ctx.params.id },
    });
    await memory.commit(transaction);
    ctx.status = 204;
  });
  router.put('/documents/:id', () => {
    throw Object.assign(new Error('conflict'), { statusCode: 409 });
  });
  router.patch('/documents/:id', () => {
    throw 'not an error object';
  });

  app.use(auditMiddleware({ auditor, ...args.options }));
  app.use(authenticate);
  app.use(router.routes());
  return { app, memory, effects };
};

const outcomes = (entries: AuditEntry[]) => {
  return entries.map((entry) => {
    return [entry.action, entry.outcome];
  });
};

test('a mutation records an intent before the route and its result after', async () => {
  const { app, memory } = setup();

  const response = await request(app.callback())
    .post('/documents/doc_1')
    .set('x-user', 'usr_1')
    .set('user-agent', 'tests/1.0')
    .set('x-request-id', 'req_abc');

  expect(response.status).toBe(201);
  expect(response.headers['x-request-id']).toBe('req_abc');
  const [intent, result] = memory.entries();
  expect(intent).toMatchObject({
    action: 'POST /documents/doc_1',
    outcome: 'pending',
    actor: null,
    requestId: 'req_abc',
    intentId: null,
    metadata: { http: { method: 'POST', path: '/documents/doc_1' } },
  });
  expect(result).toMatchObject({
    action: 'POST /documents/:id',
    outcome: 'success',
    intentId: intent.id,
    actor: { type: 'user', id: 'usr_1' },
    resource: { type: 'document', id: 'doc_1' },
    requestId: 'req_abc',
    ip: expect.any(String),
    userAgent: 'tests/1.0',
    metadata: {
      reason: 'edit',
      http: {
        method: 'POST',
        path: '/documents/doc_1',
        route: '/documents/:id',
        status: 201,
      },
    },
  });
});

test('when the intent cannot be stored, the route does not run and the answer is 503', async () => {
  const { sink, memory } = failingSink({ intents: true });
  const { app, effects } = setup({ sink, memory });

  const response = await request(app.callback()).post('/documents/doc_1');

  expect(response.status).toBe(503);
  expect(response.headers['retry-after']).toBe('1');
  expect(effects).toEqual([]);
  expect(memory.entries()).toEqual([]);
});

test('when the result cannot be stored, the response keeps the route outcome', async () => {
  const { sink, memory } = failingSink({ results: true });
  const onCompletionFailure = jest.fn();
  const { app, effects } = setup({
    sink,
    memory,
    auditorOptions: { completionAttempts: 2, onCompletionFailure },
  });

  const response = await request(app.callback()).post('/documents/doc_1');

  expect(response.status).toBe(201);
  expect(response.body).toEqual({ ok: true });
  expect(effects).toEqual(['create doc_1']);
  expect(outcomes(memory.entries())).toEqual([
    ['POST /documents/doc_1', 'pending'],
  ]);
  expect(onCompletionFailure).toHaveBeenCalledTimes(1);
});

test('a failed route whose result cannot be stored keeps its own error', async () => {
  const { sink, memory } = failingSink({ results: true });
  const { app } = setup({
    sink,
    memory,
    auditorOptions: { completionAttempts: 1, onCompletionFailure: jest.fn() },
  });

  await request(app.callback()).put('/documents/doc_1').expect(409);
});

test('reads are not recorded unless the route asks, and then once, after it', async () => {
  const { app, memory } = setup();

  await request(app.callback()).get('/documents/doc_1').expect(200);
  expect(memory.entries()).toEqual([]);

  await request(app.callback())
    .get('/secrets/sec_1')
    .set('x-user', 'usr_1')
    .expect(200);
  expect(memory.entries()).toEqual([
    expect.objectContaining({
      action: 'secrets.read',
      outcome: 'success',
      intentId: null,
      actor: { type: 'user', id: 'usr_1' },
      resource: { type: 'secret', id: 'sec_1' },
    }),
  ]);
});

test('a read the route asked to record fails closed: it has no effect to repeat', async () => {
  const { sink, memory } = failingSink({ intents: true });
  const { app } = setup({ sink, memory });

  await request(app.callback()).get('/secrets/sec_1').expect(503);
});

test('a failed read the route asked to record is recorded as a failure', async () => {
  const { app, memory } = setup();

  await request(app.callback()).get('/broken').expect(500);

  expect(outcomes(memory.entries())).toEqual([['reports.read', 'failure']]);
});

test('a refusal completes the intent as denied, with no actor', async () => {
  const { app, memory } = setup();

  await request(app.callback())
    .post('/documents/doc_1')
    .set('x-user', 'blocked')
    .expect(403);

  expect(memory.entries()[1]).toMatchObject({
    outcome: 'denied',
    actor: null,
    resource: null,
  });
});

test.each([
  ['an http error', 'put', 409],
  ['a thrown non-error', 'patch', 500],
] as const)(
  '%s completes the intent as a failure with its status',
  async (_, method, status) => {
    const { app, memory } = setup();

    await request(app.callback())[method]('/documents/doc_1').expect(status);

    expect(memory.entries()[1]).toMatchObject({
      outcome: 'failure',
      metadata: expect.objectContaining({
        http: expect.objectContaining({ status }),
      }),
    });
  }
);

test('an unmatched mutation completes with its path as action', async () => {
  const { app, memory } = setup();

  await request(app.callback()).post('/nowhere').expect(404);

  expect(outcomes(memory.entries())).toEqual([
    ['POST /nowhere', 'pending'],
    ['POST /nowhere', 'failure'],
  ]);
});

test('a route that records in its transaction adds its entry between intent and result', async () => {
  const { app, memory } = setup();

  await request(app.callback())
    .delete('/documents/doc_1')
    .set('x-user', 'usr_1')
    .set('x-request-id', 'req_tx')
    .expect(204);

  expect(outcomes(memory.entries())).toEqual([
    ['DELETE /documents/doc_1', 'pending'],
    ['documents.delete', 'success'],
    ['DELETE /documents/:id', 'success'],
  ]);
  expect(memory.entries()[1]).toMatchObject({
    actor: { type: 'user', id: 'usr_1' },
    requestId: 'req_tx',
  });
});

test('an actor the resolver gets wrong fails closed before the route runs', async () => {
  const { app, memory, effects } = setup({
    options: {
      resolveActor: () => {
        return { type: 'api_key', id: '' };
      },
    },
  });

  await request(app.callback()).post('/documents/doc_1').expect(503);
  expect(effects).toEqual([]);
  expect(memory.entries()).toEqual([]);
});

test('an invalid request id is replaced with a generated one', async () => {
  const { app, memory } = setup();

  const response = await request(app.callback())
    .post('/documents/doc_1')
    .set('x-request-id', 'has spaces');

  expect(response.headers['x-request-id']).toMatch(/^[0-9a-f-]{36}$/);
  expect(memory.entries()[1].requestId).toBe(response.headers['x-request-id']);
  expect(memory.entries()[1].userAgent).toBeNull();
});

test('options override methods, actor, action and the request id header', async () => {
  const { app, memory } = setup({
    options: {
      methods: ['get'],
      resolveActor: (ctx) => {
        return { type: 'api_key', id: ctx.get('x-key') || 'key_none' };
      },
      resolveAction: (ctx) => {
        return `custom:${ctx.method}`;
      },
      requestIdHeader: 'x-correlation-id',
    },
  });

  const response = await request(app.callback())
    .get('/documents/doc_1')
    .set('x-key', 'key_1')
    .set('x-correlation-id', 'cor_1');
  await request(app.callback()).post('/documents/doc_2').expect(201);

  expect(response.headers['x-correlation-id']).toBe('cor_1');
  expect(outcomes(memory.entries())).toEqual([
    ['GET /documents/doc_1', 'pending'],
    ['custom:GET', 'success'],
    ['custom:POST', 'success'],
  ]);
  expect(memory.entries()[1]).toMatchObject({
    actor: { type: 'api_key', id: 'key_1' },
    requestId: 'cor_1',
  });
});

test.each([[{ id: '' }], [{ id: 42 }], [{ name: 'no id' }], ['usr_1']])(
  'the default actor is null for user %p',
  async (user) => {
    const { app, memory } = setup();
    app.middleware.splice(1, 0, async (ctx, next) => {
      ctx.state.user = user;
      await next();
    });

    await request(app.callback()).post('/documents/doc_1').expect(201);

    expect(memory.entries()[1].actor).toBeNull();
  }
);
