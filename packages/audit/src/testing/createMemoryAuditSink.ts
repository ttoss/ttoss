import type { AuditEntry, AuditSink } from '../types';

/** A transaction of the memory sink: entries become visible on `commit`. */
export type MemoryAuditTransaction = {
  entries: AuditEntry[];
};

export type MemoryAuditSink = AuditSink<MemoryAuditTransaction> & {
  /** Stored entries, in write order. */
  entries: () => AuditEntry[];
  commit: (transaction: MemoryAuditTransaction) => Promise<void>;
};

const clone = (entry: AuditEntry): AuditEntry => {
  return structuredClone(entry);
};

/** An in-process sink for tests. It meets the sink contract but is not durable. */
export const createMemoryAuditSink = (): MemoryAuditSink => {
  const stored = new Map<string, AuditEntry>();

  const store = async (entries: AuditEntry[]): Promise<void> => {
    const ids = new Set<string>();
    for (const entry of entries) {
      if (stored.has(entry.id) || ids.has(entry.id)) {
        throw new Error(`Audit entry ${entry.id} is already stored`);
      }
      ids.add(entry.id);
    }
    for (const entry of entries) {
      stored.set(entry.id, clone(entry));
    }
  };

  return {
    write: ({ entries }) => {
      return store(entries);
    },
    writeInTransaction: async ({ transaction, entries }) => {
      transaction.entries.push(...entries.map(clone));
    },
    commit: (transaction) => {
      return store(transaction.entries);
    },
    entries: () => {
      return [...stored.values()].map(clone);
    },
  };
};
