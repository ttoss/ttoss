import { buildAuditEntry, defaultGenerateId } from './buildAuditEntry';
import {
  completeIntent,
  type CompletionFailure,
  type CompletionOptions,
  defaultOnCompletionFailure,
} from './completeIntent';
import { getAuditContext } from './context';
import { AuditError } from './errors';
import { createGroupCommit, type GroupCommit } from './groupCommit';
import type {
  AuditCompletion,
  AuditEntry,
  AuditEntryInput,
  AuditIntentInput,
  AuditOutcome,
  AuditSink,
} from './types';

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
  /** Writes of a result entry before giving up. Default 5. */
  completionAttempts?: number;
  /** Wait before the first retry of a result entry, doubled after each. Default 100 ms. */
  completionRetryMs?: number;
  /**
   * Called when a result entry could not be stored after every attempt.
   * Default: a process warning with code `AUDIT_COMPLETION_FAILED`.
   */
  onCompletionFailure?: (failure: CompletionFailure) => void;
  now?: () => Date;
  generateId?: () => string;
};

/** An intent stored before its action's effect. */
export type AuditIntent = {
  entry: AuditEntry;
  /**
   * Stores the result, linked by `intentId`. Never rejects: on failure it
   * retries, then calls `onCompletionFailure`. A second call returns the first.
   */
  complete: (completion: AuditCompletion) => Promise<void>;
};

export type Auditor<Transaction> = {
  /**
   * Resolves with the entry once the sink stored it; rejects with an
   * `AuditError` otherwise. Concurrent calls share one `sink.write`.
   */
  record: (input: AuditEntryInput) => Promise<AuditEntry>;
  /**
   * Records an intent (`outcome: 'pending'`) before an action with an effect.
   * Rejects like `record`; when it does, do not perform the action.
   */
  begin: (input: AuditIntentInput) => Promise<AuditIntent>;
  /**
   * Writes the entry inside `transaction`. Rejects with
   * `AUDIT_NOT_TRANSACTIONAL` when the sink has no `writeInTransaction`.
   */
  recordInTransaction: (
    args: AuditEntryInput & { transaction: Transaction }
  ) => Promise<AuditEntry>;
  /**
   * Refuses new entries and intents, and resolves once every queued entry and
   * pending completion is settled.
   */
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

const parseOptions = <Transaction>(
  options: CreateAuditorOptions<Transaction>
): { groupCommit: GroupCommit; completion: CompletionOptions } => {
  return {
    groupCommit: createGroupCommit({
      sink: options.sink,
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
    }),
    completion: {
      attempts: integerOption({
        name: 'completionAttempts',
        value: options.completionAttempts,
        fallback: 5,
        minimum: 1,
      }),
      retryDelayMs: integerOption({
        name: 'completionRetryMs',
        value: options.completionRetryMs,
        fallback: 100,
        minimum: 0,
      }),
      onFailure: options.onCompletionFailure ?? defaultOnCompletionFailure,
    },
  };
};

const writeInTransaction = async <Transaction>(args: {
  sink: AuditSink<Transaction>;
  transaction: Transaction;
  entry: AuditEntry;
}): Promise<void> => {
  if (!args.sink.writeInTransaction) {
    throw new AuditError({
      code: 'AUDIT_NOT_TRANSACTIONAL',
      message: 'The audit sink cannot write inside a transaction',
    });
  }
  try {
    await args.sink.writeInTransaction({
      transaction: args.transaction,
      entries: [args.entry],
    });
  } catch (error) {
    throw new AuditError({
      code: 'AUDIT_WRITE_FAILED',
      message: 'The audit sink did not store the entry in the transaction',
      cause: error,
    });
  }
};

export const createAuditor = <Transaction = never>(
  options: CreateAuditorOptions<Transaction>
): Auditor<Transaction> => {
  const { groupCommit, completion } = parseOptions(options);
  const now =
    options.now ??
    (() => {
      return new Date();
    });
  const generateId = options.generateId ?? defaultGenerateId;
  const completions = new Set<Promise<void>>();
  let closed = false;

  const build = (input: AuditEntryInput, outcome?: AuditOutcome) => {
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
      outcome,
    });
  };

  const intentOf = (entry: AuditEntry): AuditIntent => {
    let completed: Promise<void> | undefined;
    const complete = (result: AuditCompletion): Promise<void> => {
      completed ??= completeIntent({
        intent: entry,
        completion: result,
        options: completion,
        now,
        generateId,
        enqueue: groupCommit.enqueue,
      });
      const tracked = completed;
      completions.add(tracked);
      void tracked.finally(() => {
        completions.delete(tracked);
      });
      return tracked;
    };
    return { entry, complete };
  };

  return {
    record: async (input) => {
      return groupCommit.enqueue(build(input));
    },
    begin: async (input) => {
      const entry = await groupCommit.enqueue(build(input, 'pending'));
      return intentOf(entry);
    },
    recordInTransaction: async ({ transaction, ...input }) => {
      const entry = build(input);
      await writeInTransaction({ sink: options.sink, transaction, entry });
      return entry;
    },
    close: async () => {
      closed = true;
      await Promise.all(completions);
      await groupCommit.drain();
    },
  };
};
