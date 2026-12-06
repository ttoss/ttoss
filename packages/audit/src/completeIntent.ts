import { buildAuditEntry } from './buildAuditEntry';
import type { AuditError } from './errors';
import type { AuditCompletion, AuditEntry } from './types';

export type CompletionFailure = {
  intent: AuditEntry;
  completion: AuditEntry | null;
  error: unknown;
};

export type CompletionOptions = {
  /** Writes of a result entry before giving up. Default 5. */
  attempts: number;
  /** Wait before the first retry, doubled after each. Default 100 ms. */
  retryDelayMs: number;
  /**
   * Called once a result entry could not be stored after every attempt. The
   * intent stays unconfirmed, so it can still be found and reconciled.
   */
  onFailure: (failure: CompletionFailure) => void;
};

export const defaultOnCompletionFailure = (
  failure: CompletionFailure
): void => {
  process.emitWarning(
    `The result of audit intent ${failure.intent.id} was not stored; the intent stays unconfirmed`,
    { code: 'AUDIT_COMPLETION_FAILED', detail: String(failure.error) }
  );
};

const wait = (ms: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

/**
 * Stores the result of `intent`. Never rejects: the action already had its
 * effect, so a storage failure must not be reported as the action's failure.
 */
export const completeIntent = async (args: {
  intent: AuditEntry;
  completion: AuditCompletion;
  options: CompletionOptions;
  now: () => Date;
  generateId: () => string;
  enqueue: (entry: AuditEntry) => Promise<AuditEntry>;
}): Promise<void> => {
  const { intent, completion, options } = args;
  let entry: AuditEntry;
  try {
    entry = buildAuditEntry({
      input: {
        action: completion.action ?? intent.action,
        outcome: completion.outcome,
        actor: completion.actor === undefined ? intent.actor : completion.actor,
        resource:
          completion.resource === undefined
            ? intent.resource
            : completion.resource,
        metadata:
          completion.metadata === undefined
            ? intent.metadata
            : completion.metadata,
        requestId: intent.requestId,
        ip: intent.ip,
        userAgent: intent.userAgent,
      },
      context: undefined,
      now: args.now,
      generateId: args.generateId,
      intentId: intent.id,
    });
  } catch (error) {
    options.onFailure({ intent, completion: null, error });
    return;
  }

  let lastError: AuditError | unknown;
  for (let attempt = 0; attempt < options.attempts; attempt += 1) {
    if (attempt > 0) {
      await wait(options.retryDelayMs * 2 ** (attempt - 1));
    }
    try {
      await args.enqueue(entry);
      return;
    } catch (error) {
      lastError = error;
    }
  }
  options.onFailure({ intent, completion: entry, error: lastError });
};
