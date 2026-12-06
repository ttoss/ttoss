import { randomUUID } from 'node:crypto';

import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';

import type { AuditEntry, AuditSink } from '../types';

export type AuditSinkHarness<Transaction> = {
  sink: AuditSink<Transaction>;
  /** Reads entries back from the store itself, never from a cache. */
  readEntries: (args: { ids: string[] }) => Promise<AuditEntry[]>;
  /** A sink of the same kind that cannot reach its store. */
  unavailableSink: AuditSink<Transaction>;
  /** Required when `sink.writeInTransaction` exists. */
  withTransaction?: (args: {
    outcome: 'commit' | 'rollback';
    fn: (transaction: Transaction) => Promise<void>;
  }) => Promise<void>;
  teardown?: () => Promise<void>;
};

export const makeAuditEntry = (
  overrides: Partial<AuditEntry> = {}
): AuditEntry => {
  return {
    id: randomUUID(),
    occurredAt: new Date(Math.floor(Date.now() / 1000) * 1000 + 123),
    action: 'documents.update',
    outcome: 'success',
    actor: { type: 'user', id: 'usr_1' },
    resource: { type: 'document', id: 'doc_1' },
    requestId: 'req_1',
    ip: '203.0.113.7',
    userAgent: 'conformance/1.0',
    metadata: { changed: ['title'] },
    intentId: null,
    ...overrides,
  };
};

/** Throws when the harness cannot exercise every clause the sink claims. */
export const assertAuditSinkHarness = <Transaction>(
  harness: AuditSinkHarness<Transaction>
): void => {
  if (harness.sink.writeInTransaction && !harness.withTransaction) {
    throw new Error(
      'The harness must provide withTransaction for a sink with writeInTransaction'
    );
  }
};

const makeAuditEntries = (count: number): AuditEntry[] => {
  return Array.from({ length: count }, () => {
    return makeAuditEntry();
  });
};

const byId = (entries: AuditEntry[]): AuditEntry[] => {
  return [...entries].sort((a, b) => {
    return a.id.localeCompare(b.id);
  });
};

type Suite<Transaction> = {
  harness: () => AuditSinkHarness<Transaction>;
  expectStored: (entries: AuditEntry[]) => Promise<void>;
  expectAbsent: (entries: AuditEntry[]) => Promise<void>;
};

const defineStorageTests = <Transaction>(suite: Suite<Transaction>): void => {
  test('write resolves only once every entry is readable', async () => {
    const entries = makeAuditEntries(3);
    await suite.harness().sink.write({ entries });
    await suite.expectStored(entries);
  });

  test('every field round-trips, nulls and nested metadata included', async () => {
    const entries = [
      makeAuditEntry({
        outcome: 'denied',
        actor: null,
        resource: null,
        requestId: null,
        ip: null,
        userAgent: null,
        metadata: null,
      }),
      makeAuditEntry({
        outcome: 'failure',
        metadata: {
          nested: { list: [1, 'two', true, null], unicode: 'ação ✓' },
          count: 0,
          flag: false,
        },
      }),
    ];
    await suite.harness().sink.write({ entries });
    await suite.expectStored(entries);
  });

  test('an intent and the result that completes it round-trip', async () => {
    const intent = makeAuditEntry({ outcome: 'pending' });
    const result = makeAuditEntry({ outcome: 'success', intentId: intent.id });
    await suite.harness().sink.write({ entries: [intent] });
    await suite.harness().sink.write({ entries: [result] });
    await suite.expectStored([intent, result]);
  });

  test('an empty batch resolves', async () => {
    await expect(
      suite.harness().sink.write({ entries: [] })
    ).resolves.toBeUndefined();
  });

  test('a large batch is stored whole', async () => {
    const entries = makeAuditEntries(1000);
    await suite.harness().sink.write({ entries });
    await suite.expectStored(entries);
  });

  test('concurrent batches are all stored', async () => {
    const batches = Array.from({ length: 20 }, () => {
      return makeAuditEntries(10);
    });
    const { sink } = suite.harness();
    await Promise.all(
      batches.map((entries) => {
        return sink.write({ entries });
      })
    );
    await suite.expectStored(batches.flat());
  });
};

const defineIntegrityTests = <Transaction>(suite: Suite<Transaction>): void => {
  test('rewriting a stored entry rejects, stores nothing of its batch and keeps the original', async () => {
    const { sink } = suite.harness();
    const original = makeAuditEntry();
    await sink.write({ entries: [original] });
    const sibling = makeAuditEntry();
    const rewrite = { ...original, action: 'documents.delete' };

    await expect(
      sink.write({ entries: [sibling, rewrite] })
    ).rejects.toBeDefined();

    await suite.expectStored([original]);
    await suite.expectAbsent([sibling]);
  });

  test('a batch repeating an id rejects and stores none of it', async () => {
    const entry = makeAuditEntry();
    const sibling = makeAuditEntry();
    await expect(
      suite.harness().sink.write({ entries: [sibling, entry, entry] })
    ).rejects.toBeDefined();
    await suite.expectAbsent([entry, sibling]);
  });

  test('a sink that cannot reach its store rejects', async () => {
    await expect(
      suite.harness().unavailableSink.write({ entries: [makeAuditEntry()] })
    ).rejects.toBeDefined();
  });
};

const defineTransactionTests = <Transaction>(
  suite: Suite<Transaction>
): void => {
  test('writeInTransaction commits and rolls back with the transaction', async () => {
    const { sink, withTransaction } = suite.harness();
    const writeInTransaction = sink.writeInTransaction;
    if (!writeInTransaction || !withTransaction) {
      return;
    }
    const committed = makeAuditEntry();
    const rolledBack = makeAuditEntry();
    const writing = (entry: AuditEntry) => {
      return (transaction: Transaction) => {
        return writeInTransaction({ transaction, entries: [entry] });
      };
    };

    await withTransaction({ outcome: 'commit', fn: writing(committed) });
    await withTransaction({ outcome: 'rollback', fn: writing(rolledBack) });

    await suite.expectStored([committed]);
    await suite.expectAbsent([rolledBack]);
  });
};

/**
 * The contract every `AuditSink` must meet. Call it at the top level of a jest
 * test file; `setup` runs once and must point at a real store.
 */
export const runAuditSinkConformance = <Transaction>(args: {
  name: string;
  setup: () => Promise<AuditSinkHarness<Transaction>>;
}): void => {
  let harness: AuditSinkHarness<Transaction>;

  const read = (entries: AuditEntry[]) => {
    return harness.readEntries({
      ids: entries.map((entry) => {
        return entry.id;
      }),
    });
  };

  const suite: Suite<Transaction> = {
    harness: () => {
      return harness;
    },
    expectStored: async (entries) => {
      expect(byId(await read(entries))).toEqual(byId(entries));
    },
    expectAbsent: async (entries) => {
      expect(await read(entries)).toEqual([]);
    },
  };

  describe(`AuditSink conformance: ${args.name}`, () => {
    beforeAll(async () => {
      harness = await args.setup();
      assertAuditSinkHarness(harness);
    });

    afterAll(async () => {
      await harness?.teardown?.();
    });

    defineStorageTests(suite);
    defineIntegrityTests(suite);
    defineTransactionTests(suite);
  });
};
