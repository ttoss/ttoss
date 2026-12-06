import {
  type AuditEntry,
  type AuditSink,
  createAuditor,
  runWithAuditContext,
} from 'src/index';
import { createMemoryAuditSink } from 'src/testing';

const flakySink = (failures: number) => {
  const memory = createMemoryAuditSink();
  let remaining = failures;
  const sink: AuditSink = {
    write: jest.fn(async ({ entries }) => {
      if (
        entries.some((entry: AuditEntry) => {
          return entry.intentId !== null;
        }) &&
        remaining > 0
      ) {
        remaining -= 1;
        throw new Error('down');
      }
      return memory.write({ entries });
    }),
  };
  return { sink, memory };
};

test('begin stores a pending intent; complete stores the result linked to it', async () => {
  const memory = createMemoryAuditSink();
  const auditor = createAuditor({ sink: memory, maxWaitMs: 0 });

  const intent = await runWithAuditContext({
    context: {
      getActor: () => {
        return { type: 'user', id: 'usr_1' };
      },
      requestId: 'req_1',
      ip: '203.0.113.7',
      userAgent: 'tests',
    },
    fn: () => {
      return auditor.begin({
        action: 'payments.charge',
        resource: { type: 'invoice', id: 'inv_1' },
        metadata: { amount: 10 },
      });
    },
  });
  expect(memory.entries()).toEqual([intent.entry]);
  expect(intent.entry).toMatchObject({ outcome: 'pending', intentId: null });

  await intent.complete({ outcome: 'success', metadata: { chargeId: 'ch_1' } });

  const [, result] = memory.entries();
  expect(result).toMatchObject({
    action: 'payments.charge',
    outcome: 'success',
    intentId: intent.entry.id,
    actor: { type: 'user', id: 'usr_1' },
    resource: { type: 'invoice', id: 'inv_1' },
    requestId: 'req_1',
    ip: '203.0.113.7',
    userAgent: 'tests',
    metadata: { chargeId: 'ch_1' },
  });
  expect(result.id).not.toBe(intent.entry.id);
});

test('complete copies what it leaves out from the intent and overrides what it sends', async () => {
  const memory = createMemoryAuditSink();
  const auditor = createAuditor({ sink: memory, maxWaitMs: 0 });
  const intent = await auditor.begin({
    action: 'POST /documents',
    actor: null,
    metadata: { http: { method: 'POST' } },
  });

  await intent.complete({
    outcome: 'denied',
    action: 'documents.create',
    actor: { type: 'user', id: 'usr_2' },
    resource: { type: 'document', id: 'doc_9' },
  });

  expect(memory.entries()[1]).toMatchObject({
    action: 'documents.create',
    outcome: 'denied',
    actor: { type: 'user', id: 'usr_2' },
    resource: { type: 'document', id: 'doc_9' },
    metadata: { http: { method: 'POST' } },
  });
});

test('a second complete returns the first and stores one result', async () => {
  const memory = createMemoryAuditSink();
  const auditor = createAuditor({ sink: memory, maxWaitMs: 0 });
  const intent = await auditor.begin({ action: 'a' });

  const first = intent.complete({ outcome: 'success' });
  const second = intent.complete({ outcome: 'failure' });
  await Promise.all([first, second]);

  expect(
    memory.entries().map((entry) => {
      return entry.outcome;
    })
  ).toEqual(['pending', 'success']);
});

test('begin rejects when the intent cannot be stored, so the action must not run', async () => {
  const auditor = createAuditor({
    sink: {
      write: async () => {
        throw new Error('down');
      },
    },
    maxWaitMs: 0,
  });

  await expect(auditor.begin({ action: 'a' })).rejects.toMatchObject({
    code: 'AUDIT_WRITE_FAILED',
  });
});

test('begin refuses an outcome: an intent is always pending', async () => {
  const memory = createMemoryAuditSink();
  const auditor = createAuditor({ sink: memory, maxWaitMs: 0 });

  const intent = await auditor.begin({
    action: 'a',
    outcome: 'success',
  } as Parameters<typeof auditor.begin>[0]);

  expect(intent.entry.outcome).toBe('pending');
});

test('record refuses a pending outcome', async () => {
  const auditor = createAuditor({
    sink: createMemoryAuditSink(),
    maxWaitMs: 0,
  });

  await expect(
    auditor.record({ action: 'a', outcome: 'pending' as 'success' })
  ).rejects.toMatchObject({ code: 'AUDIT_INVALID_ENTRY' });
});

test('complete retries a failed write and never rejects', async () => {
  const { sink, memory } = flakySink(2);
  const onCompletionFailure = jest.fn();
  const auditor = createAuditor({
    sink,
    maxWaitMs: 0,
    completionRetryMs: 1,
    onCompletionFailure,
  });
  const intent = await auditor.begin({ action: 'a' });

  await expect(
    intent.complete({ outcome: 'success' })
  ).resolves.toBeUndefined();

  expect(sink.write).toHaveBeenCalledTimes(4);
  expect(memory.entries()).toHaveLength(2);
  expect(onCompletionFailure).not.toHaveBeenCalled();
});

test('complete reports a result it could not store after every attempt', async () => {
  const { sink, memory } = flakySink(10);
  const onCompletionFailure = jest.fn();
  const auditor = createAuditor({
    sink,
    maxWaitMs: 0,
    completionAttempts: 3,
    completionRetryMs: 0,
    onCompletionFailure,
  });
  const intent = await auditor.begin({ action: 'a' });

  await expect(
    intent.complete({ outcome: 'success' })
  ).resolves.toBeUndefined();

  expect(memory.entries()).toEqual([intent.entry]);
  expect(onCompletionFailure).toHaveBeenCalledWith({
    intent: intent.entry,
    completion: expect.objectContaining({ intentId: intent.entry.id }),
    error: expect.objectContaining({ code: 'AUDIT_WRITE_FAILED' }),
  });
});

test('an invalid completion is reported, not thrown', async () => {
  const onCompletionFailure = jest.fn();
  const auditor = createAuditor({
    sink: createMemoryAuditSink(),
    maxWaitMs: 0,
    onCompletionFailure,
  });
  const intent = await auditor.begin({ action: 'a' });

  await intent.complete({ outcome: 'success', actor: { type: '', id: 'x' } });

  expect(onCompletionFailure).toHaveBeenCalledWith({
    intent: intent.entry,
    completion: null,
    error: expect.objectContaining({ code: 'AUDIT_INVALID_ENTRY' }),
  });
});

test('the default failure handler emits a process warning', async () => {
  const warn = jest.spyOn(process, 'emitWarning').mockImplementation(() => {
    return undefined;
  });
  const { sink } = flakySink(10);
  const auditor = createAuditor({
    sink,
    maxWaitMs: 0,
    completionAttempts: 1,
  });
  const intent = await auditor.begin({ action: 'a' });

  await intent.complete({ outcome: 'success' });

  expect(warn).toHaveBeenCalledWith(
    expect.stringContaining(intent.entry.id),
    expect.objectContaining({ code: 'AUDIT_COMPLETION_FAILED' })
  );
  warn.mockRestore();
});

test('close waits for pending completions, and refuses new intents', async () => {
  const { sink, memory } = flakySink(1);
  const auditor = createAuditor({ sink, maxWaitMs: 0, completionRetryMs: 5 });
  const intent = await auditor.begin({ action: 'a' });

  void intent.complete({ outcome: 'success' });
  await auditor.close();

  expect(memory.entries()).toHaveLength(2);
  await expect(auditor.begin({ action: 'b' })).rejects.toMatchObject({
    code: 'AUDIT_CLOSED',
  });
});

test.each([
  ['completionAttempts', { completionAttempts: 0 }],
  ['completionRetryMs', { completionRetryMs: -1 }],
])('rejects an invalid %s', (name, options) => {
  expect(() => {
    return createAuditor({ sink: createMemoryAuditSink(), ...options });
  }).toThrow(name);
});
