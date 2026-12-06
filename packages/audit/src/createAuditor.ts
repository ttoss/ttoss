import { buildAuditEntry, defaultGenerateId } from './buildAuditEntry';
import { countExplicitRecord, getAuditContext } from './context';
import { AuditError } from './errors';
import { createGroupCommit } from './groupCommit';
import type { AuditEntry, AuditEntryInput, AuditSink } from './types';

export type CreateAuditorOptions<Transaction> = {
  sink: AuditSink<Transaction>;
  /** Entries per `sink.write` call. Default 100. */
  maxBatchSize?: number;
  /** How long an entry waits for others to share its write. Default 2 ms. */
  maxWaitMs?: number;
  /**
   * Entries queued or being written at once. Past it, `record` rejects at once
   * instead of buffering without bound. Default 10 000.
   */
  maxPending?: number;
  now?: () => Date;
  generateId?: () => string;
};

export type Auditor<Transaction> = {
  /**
   * Resolves with the entry once the sink stored it; rejects with an
   * `AuditError` otherwise. Concurrent calls share one `sink.write`.
   */
  record: (input: AuditEntryInput) => Promise<AuditEntry>;
  /**
   * Writes the entry inside `transaction`. Rejects with
   * `AUDIT_NOT_TRANSACTIONAL` when the sink has no `writeInTransaction`.
   */
  recordInTransaction: (
    args: AuditEntryInput & { transaction: Transaction }
  ) => Promise<AuditEntry>;
  /** Refuses new entries and resolves once every queued one is settled. */
  close: () => Promise<void>;
};

const integerOption = (args: {
  name: string;
  value: number | undefined;
  fallback: number;
  minimum: number;
}): number => {
  const value = args.value ?? args.fallback;
  if (!Number.isInteger(value) || value < args.minimum) {
    throw new TypeError(`${args.name} must be an integer >= ${args.minimum}`);
  }
  return value;
};

export const createAuditor = <Transaction = never>(
  options: CreateAuditorOptions<Transaction>
): Auditor<Transaction> => {
  const { sink } = options;
  const groupCommit = createGroupCommit({
    sink,
    maxBatchSize: integerOption({
      name: 'maxBatchSize',
      value: options.maxBatchSize,
      fallback: 100,
      minimum: 1,
    }),
    maxWaitMs: integerOption({
      name: 'maxWaitMs',
      value: options.maxWaitMs,
      fallback: 2,
      minimum: 0,
    }),
    maxPending: integerOption({
      name: 'maxPending',
      value: options.maxPending,
      fallback: 10_000,
      minimum: 1,
    }),
  });
  const now =
    options.now ??
    (() => {
      return new Date();
    });
  const generateId = options.generateId ?? defaultGenerateId;
  let closed = false;

  const build = (input: AuditEntryInput): AuditEntry => {
    if (closed) {
      throw new AuditError({
        code: 'AUDIT_CLOSED',
        message: 'The auditor is closed',
      });
    }
    return buildAuditEntry({
      input,
      context: getAuditContext(),
      now,
      generateId,
    });
  };

  const record = async (input: AuditEntryInput): Promise<AuditEntry> => {
    const stored = await groupCommit.enqueue(build(input));
    countExplicitRecord();
    return stored;
  };

  const recordInTransaction = async ({
    transaction,
    ...input
  }: AuditEntryInput & { transaction: Transaction }): Promise<AuditEntry> => {
    const entry = build(input);
    if (!sink.writeInTransaction) {
      throw new AuditError({
        code: 'AUDIT_NOT_TRANSACTIONAL',
        message: 'The audit sink cannot write inside a transaction',
      });
    }
    try {
      await sink.writeInTransaction({ transaction, entries: [entry] });
    } catch (error) {
      throw new AuditError({
        code: 'AUDIT_WRITE_FAILED',
        message: 'The audit sink did not store the entry in the transaction',
        cause: error,
      });
    }
    countExplicitRecord();
    return entry;
  };

  const close = async (): Promise<void> => {
    closed = true;
    await groupCommit.drain();
  };

  return { record, recordInTransaction, close };
};
