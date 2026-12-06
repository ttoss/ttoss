import {
  type AuditEntry,
  AuditError,
  type AuditSink,
  createAuditor,
  getExplicitRecordCount,
  isAuditError,
  runWithAuditContext,
} from 'src/index';
import {
  createMemoryAuditSink,
  type MemoryAuditTransaction,
} from 'src/testing';

const deferred = () => {
  let resolve!: () => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

const recordingSink = () => {
  const batches: AuditEntry[][] = [];
  const sink: AuditSink = {
    write: jest.fn(async ({ entries }) => {
      batches.push(entries);
    }),
  };
  return { sink, batches };
};

const FIXED = new Date('2026-12-06T12:00:00.000Z');

test('record resolves with the stored entry only after the sink stored it', async () => {
  const gate = deferred();
  const sink: AuditSink = {
    write: jest.fn(() => {
      return gate.promise;
    }),
  };
  const auditor = createAuditor({
    sink,
    maxWaitMs: 0,
    now: () => {
      return FIXED;
    },
    generateId: () => {
      return 'aud_1';
    },
  });

  let settled = false;
  const recorded = auditor
    .record({ action: 'secrets.delete' })
    .then((entry) => {
      settled = true;
      return entry;
    });
  await new Promise((resolve) => {
    setTimeout(resolve, 5);
  });
  expect(sink.write).toHaveBeenCalledTimes(1);
  expect(settled).toBe(false);

  gate.resolve();
  await expect(recorded).resolves.toEqual({
    id: 'aud_1',
    occurredAt: FIXED,
    action: 'secrets.delete',
    outcome: 'success',
    actor: null,
    resource: null,
    requestId: null,
    ip: null,
    userAgent: null,
    metadata: null,
  });
});

test('concurrent records share one write', async () => {
  const { sink, batches } = recordingSink();
  const auditor = createAuditor({ sink, maxWaitMs: 5 });

  await Promise.all(
    Array.from({ length: 10 }, (_, index) => {
      return auditor.record({ action: `a.${index}` });
    })
  );

  expect(batches).toHaveLength(1);
  expect(batches[0]).toHaveLength(10);
});

test('a full batch is written without waiting for the timer', async () => {
  const { sink, batches } = recordingSink();
  const auditor = createAuditor({ sink, maxBatchSize: 3, maxWaitMs: 60_000 });

  await Promise.all(
    Array.from({ length: 7 }, (_, index) => {
      return auditor.record({ action: `a.${index}` });
    }).slice(0, 6)
  );

  expect(
    batches.map((batch) => {
      return batch.length;
    })
  ).toEqual([3, 3]);
  await auditor.close();
  expect(batches.flat()).toHaveLength(7);
});

test('maxBatchSize 1 writes each entry on its own', async () => {
  const { sink, batches } = recordingSink();
  const auditor = createAuditor({ sink, maxBatchSize: 1 });

  await Promise.all([
    auditor.record({ action: 'a' }),
    auditor.record({ action: 'b' }),
  ]);

  expect(batches).toHaveLength(2);
});

test('a failed write rejects every entry of its batch with AUDIT_WRITE_FAILED', async () => {
  const cause = new Error('connection refused');
  const sink: AuditSink = {
    write: jest.fn().mockRejectedValue(cause),
  };
  const auditor = createAuditor({ sink, maxWaitMs: 1 });

  const results = await Promise.allSettled([
    auditor.record({ action: 'a' }),
    auditor.record({ action: 'b' }),
  ]);

  for (const result of results) {
    expect(result.status).toBe('rejected');
    const reason = (result as PromiseRejectedResult).reason;
    expect(isAuditError(reason)).toBe(true);
    expect(reason).toMatchObject({ code: 'AUDIT_WRITE_FAILED', cause });
  }
});

test('a sink that throws synchronously still rejects', async () => {
  const sink: AuditSink = {
    write: () => {
      throw new Error('boom');
    },
  };
  const auditor = createAuditor({ sink, maxWaitMs: 0 });

  await expect(auditor.record({ action: 'a' })).rejects.toMatchObject({
    code: 'AUDIT_WRITE_FAILED',
  });
});

test('record rejects at once past maxPending, and accepts again once written', async () => {
  const gate = deferred();
  const sink: AuditSink = {
    write: jest.fn(() => {
      return gate.promise;
    }),
  };
  const auditor = createAuditor({ sink, maxPending: 2, maxWaitMs: 0 });

  const first = auditor.record({ action: 'a' });
  const second = auditor.record({ action: 'b' });
  await expect(auditor.record({ action: 'c' })).rejects.toMatchObject({
    code: 'AUDIT_BACKPRESSURE',
  });

  gate.resolve();
  await Promise.all([first, second]);
  await expect(auditor.record({ action: 'd' })).resolves.toMatchObject({
    action: 'd',
  });
});

test('an invalid entry rejects before reaching the sink', async () => {
  const { sink } = recordingSink();
  const auditor = createAuditor({ sink });

  await expect(auditor.record({ action: ' ' })).rejects.toMatchObject({
    code: 'AUDIT_INVALID_ENTRY',
  });
  expect(sink.write).not.toHaveBeenCalled();
});

test('close writes what is queued and refuses new entries', async () => {
  const { sink, batches } = recordingSink();
  const auditor = createAuditor({ sink, maxWaitMs: 60_000 });

  const queued = auditor.record({ action: 'a' });
  await auditor.close();

  await expect(queued).resolves.toMatchObject({ action: 'a' });
  expect(batches).toHaveLength(1);
  await expect(auditor.record({ action: 'b' })).rejects.toMatchObject({
    code: 'AUDIT_CLOSED',
  });
  await expect(
    auditor.recordInTransaction({
      action: 'b',
      transaction: undefined as never,
    })
  ).rejects.toMatchObject({ code: 'AUDIT_CLOSED' });
});

test('entries inherit the audit context, read when the entry is built', async () => {
  const { sink } = recordingSink();
  const auditor = createAuditor({ sink, maxWaitMs: 0 });
  let actor: { type: string; id: string } | null = null;

  const entry = await runWithAuditContext({
    context: {
      getActor: () => {
        return actor;
      },
      requestId: 'req_1',
      ip: '203.0.113.7',
      userAgent: 'test',
    },
    fn: async () => {
      actor = { type: 'user', id: 'usr_1' };
      return auditor.record({ action: 'a' });
    },
  });

  expect(entry).toMatchObject({
    actor: { type: 'user', id: 'usr_1' },
    requestId: 'req_1',
    ip: '203.0.113.7',
    userAgent: 'test',
  });
});

test('explicit null overrides the context; absent inherits it', async () => {
  const { sink } = recordingSink();
  const auditor = createAuditor({ sink, maxWaitMs: 0 });

  const entry = await runWithAuditContext({
    context: {
      getActor: () => {
        return { type: 'user', id: 'usr_1' };
      },
      requestId: 'req_1',
      ip: '203.0.113.7',
    },
    fn: () => {
      return auditor.record({ action: 'a', actor: null, ip: null });
    },
  });

  expect(entry).toMatchObject({ actor: null, ip: null, requestId: 'req_1' });
});

test('records are counted in their scope, and only once stored', async () => {
  const sink: AuditSink = {
    write: jest
      .fn()
      .mockRejectedValueOnce(new Error('down'))
      .mockResolvedValue(undefined),
  };
  const auditor = createAuditor({ sink, maxWaitMs: 0 });

  const counts = await runWithAuditContext({
    context: {},
    fn: async () => {
      await auditor.record({ action: 'a' }).catch(() => {
        return undefined;
      });
      const afterFailure = getExplicitRecordCount();
      await auditor.record({ action: 'b' });
      return { afterFailure, afterSuccess: getExplicitRecordCount() };
    },
  });

  expect(counts).toEqual({ afterFailure: 0, afterSuccess: 1 });
  expect(getExplicitRecordCount()).toBe(0);
});

describe('recordInTransaction', () => {
  test('writes through writeInTransaction, outside the batch', async () => {
    const sink = createMemoryAuditSink();
    const write = jest.spyOn(sink, 'write');
    const auditor = createAuditor<MemoryAuditTransaction>({ sink });
    const transaction: MemoryAuditTransaction = { entries: [] };

    const entry = await runWithAuditContext({
      context: { requestId: 'req_1' },
      fn: async () => {
        const recorded = await auditor.recordInTransaction({
          transaction,
          action: 'secrets.delete',
          resource: { type: 'secret', id: 'sec_1' },
        });
        expect(getExplicitRecordCount()).toBe(1);
        return recorded;
      },
    });

    expect(write).not.toHaveBeenCalled();
    expect(sink.entries()).toEqual([]);
    await sink.commit(transaction);
    expect(sink.entries()).toEqual([entry]);
    expect(entry).toMatchObject({ requestId: 'req_1' });
  });

  test('rejects with AUDIT_NOT_TRANSACTIONAL when the sink cannot', async () => {
    const { sink } = recordingSink();
    const auditor = createAuditor({ sink });

    await expect(
      auditor.recordInTransaction({
        action: 'a',
        transaction: undefined as never,
      })
    ).rejects.toMatchObject({ code: 'AUDIT_NOT_TRANSACTIONAL' });
  });

  test('wraps a sink failure so the caller rolls back', async () => {
    const cause = new Error('serialization failure');
    const sink: AuditSink<string> = {
      write: jest.fn(),
      writeInTransaction: jest.fn().mockRejectedValue(cause),
    };
    const auditor = createAuditor({ sink });

    await expect(
      auditor.recordInTransaction({ action: 'a', transaction: 'tx' })
    ).rejects.toMatchObject({ code: 'AUDIT_WRITE_FAILED', cause });
    expect(sink.writeInTransaction).toHaveBeenCalledWith({
      transaction: 'tx',
      entries: [expect.objectContaining({ action: 'a' })],
    });
  });
});

test.each([
  ['maxBatchSize', { maxBatchSize: 0 }],
  ['maxBatchSize', { maxBatchSize: 1.5 }],
  ['maxWaitMs', { maxWaitMs: -1 }],
  ['maxPending', { maxPending: 0 }],
])('rejects an invalid %s', (name, options) => {
  expect(() => {
    return createAuditor({ sink: recordingSink().sink, ...options });
  }).toThrow(name);
});

test('AuditError carries its code and cause', () => {
  const cause = new Error('x');
  const error = new AuditError({ code: 'AUDIT_CLOSED', message: 'm', cause });
  expect(error).toBeInstanceOf(Error);
  expect(error).toMatchObject({
    name: 'AuditError',
    code: 'AUDIT_CLOSED',
    cause,
  });
  expect(isAuditError(new Error('x'))).toBe(false);
});
