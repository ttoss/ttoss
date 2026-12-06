import { AuditError } from './errors';
import type { AuditEntry, AuditSink } from './types';

type Pending = {
  entry: AuditEntry;
  resolve: (entry: AuditEntry) => void;
  reject: (error: AuditError) => void;
};

export type GroupCommit = {
  /** Resolves once the batch holding `entry` is stored. */
  enqueue: (entry: AuditEntry) => Promise<AuditEntry>;
  /** Writes what is queued and resolves once every write settled. */
  drain: () => Promise<void>;
};

/**
 * Collects entries for up to `maxWaitMs`, or until `maxBatchSize` are queued,
 * and stores them with one `sink.write`. Batches are written concurrently.
 */
export const createGroupCommit = (args: {
  sink: Pick<AuditSink<unknown>, 'write'>;
  maxBatchSize: number;
  maxWaitMs: number;
  maxPending: number;
}): GroupCommit => {
  let queue: Pending[] = [];
  let outstanding = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const inFlight = new Set<Promise<void>>();

  const writeBatch = async (batch: Pending[]): Promise<void> => {
    try {
      await args.sink.write({
        entries: batch.map((pending) => {
          return pending.entry;
        }),
      });
      for (const pending of batch) {
        pending.resolve(pending.entry);
      }
    } catch (error_) {
      const error = new AuditError({
        code: 'AUDIT_WRITE_FAILED',
        message: 'The audit sink did not store the batch',
        cause: error_,
      });
      for (const pending of batch) {
        pending.reject(error);
      }
    } finally {
      outstanding -= batch.length;
    }
  };

  const flush = (): void => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    while (queue.length > 0) {
      const batch = queue.slice(0, args.maxBatchSize);
      queue = queue.slice(args.maxBatchSize);
      const write = writeBatch(batch);
      inFlight.add(write);
      void write.finally(() => {
        inFlight.delete(write);
      });
    }
  };

  const enqueue = (entry: AuditEntry): Promise<AuditEntry> => {
    if (outstanding >= args.maxPending) {
      return Promise.reject(
        new AuditError({
          code: 'AUDIT_BACKPRESSURE',
          message: `More than ${args.maxPending} audit entries are pending`,
        })
      );
    }
    outstanding += 1;
    const stored = new Promise<AuditEntry>((resolve, reject) => {
      queue.push({ entry, resolve, reject });
    });
    if (queue.length >= args.maxBatchSize) {
      flush();
    } else if (timer === undefined) {
      timer = setTimeout(flush, args.maxWaitMs);
    }
    return stored;
  };

  const drain = async (): Promise<void> => {
    flush();
    await Promise.all(inFlight);
  };

  return { enqueue, drain };
};
