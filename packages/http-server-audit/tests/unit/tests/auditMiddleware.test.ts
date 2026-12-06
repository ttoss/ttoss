import { type AuditSink, createAuditor } from '@ttoss/audit';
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

const setup = (
  args: {
    sink?: AuditSink<MemoryAuditTransaction>;
    options?: Partial<AuditMiddlewareOptions>;
  } = {}
) => {
  const memory = createMemoryAuditSink();
  const sink = args.sink ?? memory;
  const auditor = createAuditor<MemoryAuditTransaction>({ sink, maxWaitMs: 0 });
  const app = new App();
  app.silent = true;
  const router = new Router();

  router.post('/documents/:id', (ctx) => {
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
  router.delete('/documents/:id', async (ctx) => {
    const transaction: MemoryAuditTransaction = { entries: [] };
    await auditor.recordInTransaction({
      transaction,
      action: 'documents.delete',
      resource: { type: 'document', id: ctx.params.id },
    });
    await memory.commit(transaction);
    if (ctx.get('x-fail-after-commit')) {
      throw new Error('after commit');
    }
    ctx.status = 204;
  });
  router.put('/documents/:id', () => {
    const error = Object.assign(new Error('conflict'), { statusCode: 409 });
    throw error;
  });
  router.patch('/documents/:id', () => {
    throw 'not an error object';
  });

  app.use(auditMiddleware({ auditor, ...args.options }));
  app.use(authenticate);
  app.use(router.routes());
  return { app, memory };
};

test('records a mutation with actor, request context, resource and http metadata', async () => {
  const { app, memory } = setup();

  const response = await request(app.callback())
    .post('/documents/doc_1')
    .set('x-user', 'usr_1')
    .set('user-agent', 'tests/1.0')
    .set('x-request-id', 'req_abc');

  expect(response.status).toBe(201);
  expect(response.headers['x-request-id']).toBe('req_abc');
  expect(memory.entries()).toEqual([
    expect.objectContaining({
      action: 'POST /documents/:id',
      outcome: 'success',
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
    }),
  ]);
});

test('reads are not recorded unless the route asks', async () => {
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
      resource: { type: 'secret', id: 'sec_1' },
    }),
  ]);
});

test('a refusal is recorded as denied, with no actor', async () => {
  const { app, memory } = setup();

  await request(app.callback())
    .post('/documents/doc_1')
    .set('x-user', 'blocked')
    .expect(403);

  expect(memory.entries()).toEqual([
    expect.objectContaining({ outcome: 'denied', actor: null, resource: null }),
  ]);
});

test.each([
  ['an http error', 'put', 409],
  ['a thrown non-error', 'patch', 500],
] as const)(
  '%s is recorded as a failure with its status',
  async (_, method, status) => {
    const { app, memory } = setup();

    await request(app.callback())[method]('/documents/doc_1').expect(status);

    expect(memory.entries()).toEqual([
      expect.objectContaining({
        outcome: 'failure',
        metadata: expect.objectContaining({
          http: expect.objectContaining({ status }),
        }),
      }),
    ]);
  }
);

test('an unmatched mutation is recorded with its path as action', async () => {
  const { app, memory } = setup();

  await request(app.callback()).post('/nowhere').expect(404);

  expect(memory.entries()).toEqual([
    expect.objectContaining({ action: 'POST /nowhere', outcome: 'failure' }),
  ]);
});

test('a route that records explicitly is not recorded twice', async () => {
  const { app, memory } = setup();

  await request(app.callback())
    .delete('/documents/doc_1')
    .set('x-user', 'usr_1')
    .set('x-request-id', 'req_tx')
    .expect(204);

  expect(memory.entries()).toEqual([
    expect.objectContaining({
      action: 'documents.delete',
      actor: { type: 'user', id: 'usr_1' },
      requestId: 'req_tx',
    }),
  ]);
});

test('a request failing after an explicit record still records the failure', async () => {
  const { app, memory } = setup();

  await request(app.callback())
    .delete('/documents/doc_1')
    .set('x-fail-after-commit', '1')
    .expect(500);

  expect(
    memory.entries().map((entry) => {
      return [entry.action, entry.outcome];
    })
  ).toEqual([
    ['documents.delete', 'success'],
    ['DELETE /documents/:id', 'failure'],
  ]);
});

test('no response leaves as success when the entry cannot be stored', async () => {
  const sink: AuditSink<MemoryAuditTransaction> = {
    write: async () => {
      throw new Error('database down');
    },
  };
  const { app } = setup({ sink });

  const response = await request(app.callback()).post('/documents/doc_1');

  expect(response.status).toBe(503);
  expect(response.body).not.toEqual({ ok: true });
});

test('an actor the resolver gets wrong fails closed', async () => {
  const { app, memory } = setup({
    options: {
      resolveActor: () => {
        return { type: 'api_key', id: '' };
      },
    },
  });

  await request(app.callback()).post('/documents/doc_1').expect(503);
  expect(memory.entries()).toEqual([]);
});

test('a failed request whose entry cannot be stored answers 503', async () => {
  const sink: AuditSink<MemoryAuditTransaction> = {
    write: async () => {
      throw new Error('database down');
    },
  };
  const { app } = setup({ sink });

  await request(app.callback()).put('/documents/doc_1').expect(503);
});

test('an invalid request id is replaced with a generated one', async () => {
  const { app, memory } = setup();

  const response = await request(app.callback())
    .post('/documents/doc_1')
    .set('x-request-id', 'has spaces');

  expect(response.headers['x-request-id']).toMatch(/^[0-9a-f-]{36}$/);
  expect(memory.entries()[0].requestId).toBe(response.headers['x-request-id']);
  expect(memory.entries()[0].userAgent).toBeNull();
});

test('options override methods, actor, action and the request id header', async () => {
  const { app, memory } = setup({
    options: {
      methods: ['get'],
      resolveActor: (ctx) => {
        return { type: 'api_key', id: ctx.get('x-key') };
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
  await request(app.callback())
    .post('/documents/doc_2')
    .set('x-key', 'key_2')
    .expect(201);

  expect(response.headers['x-correlation-id']).toBe('cor_1');
  expect(memory.entries()).toEqual([
    expect.objectContaining({
      action: 'custom:GET',
      actor: { type: 'api_key', id: 'key_1' },
      requestId: 'cor_1',
    }),
    expect.objectContaining({ resource: { type: 'document', id: 'doc_2' } }),
  ]);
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

    expect(memory.entries()[0].actor).toBeNull();
  }
);
