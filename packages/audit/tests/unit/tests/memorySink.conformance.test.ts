import type { AuditEntry } from 'src/index';
import {
  assertAuditSinkHarness,
  createMemoryAuditSink,
  type MemoryAuditTransaction,
  runAuditSinkConformance,
} from 'src/testing';

runAuditSinkConformance<MemoryAuditTransaction>({
  name: 'memory',
  setup: async () => {
    const sink = createMemoryAuditSink();
    return {
      sink,
      readEntries: async ({ ids }) => {
        return sink.entries().filter((entry: AuditEntry) => {
          return ids.includes(entry.id);
        });
      },
      unavailableSink: {
        write: async () => {
          throw new Error('unreachable');
        },
      },
      withTransaction: async ({ outcome, fn }) => {
        const transaction: MemoryAuditTransaction = { entries: [] };
        await fn(transaction);
        if (outcome === 'commit') {
          await sink.commit(transaction);
        }
      },
    };
  },
});

runAuditSinkConformance({
  name: 'memory without transactions',
  setup: async () => {
    const memory = createMemoryAuditSink();
    return {
      sink: { write: memory.write },
      readEntries: async ({ ids }) => {
        return memory.entries().filter((entry) => {
          return ids.includes(entry.id);
        });
      },
      unavailableSink: {
        write: async () => {
          throw new Error('unreachable');
        },
      },
    };
  },
});

test('a harness for a transactional sink must provide withTransaction', () => {
  const sink = createMemoryAuditSink();
  expect(() => {
    return assertAuditSinkHarness({
      sink,
      readEntries: async () => {
        return [];
      },
      unavailableSink: sink,
    });
  }).toThrow('withTransaction');
});
