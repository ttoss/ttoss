/** Who performed the action. */
export type AuditActor = {
  type: string;
  id: string;
};

/** What the action targeted. */
export type AuditResource = {
  type: string;
  id: string;
};

/** `denied` is an authorization refusal; `failure` is any other error. */
export type AuditOutcome = 'success' | 'failure' | 'denied';

/** One immutable, persisted record. Absent optional values are `null`. */
export type AuditEntry = {
  id: string;
  occurredAt: Date;
  action: string;
  outcome: AuditOutcome;
  actor: AuditActor | null;
  resource: AuditResource | null;
  requestId: string | null;
  ip: string | null;
  userAgent: string | null;
  metadata: Record<string, unknown> | null;
};

/**
 * What a caller records. A field left `undefined` is taken from the active
 * audit context; an explicit `null` overrides the context.
 */
export type AuditEntryInput = {
  action: string;
  outcome?: AuditOutcome;
  actor?: AuditActor | null;
  resource?: AuditResource | null;
  requestId?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  metadata?: Record<string, unknown> | null;
  occurredAt?: Date;
};

/**
 * Where entries are stored. Every implementation must pass
 * `runAuditSinkConformance` from `@ttoss/audit/testing`.
 */
export type AuditSink<Transaction = never> = {
  /**
   * Stores the batch atomically: resolves only once every entry is durable,
   * rejects with nothing stored otherwise. Never overwrites a stored entry:
   * writing one again rejects.
   */
  write: (args: { entries: AuditEntry[] }) => Promise<void>;
  /**
   * Stores the batch inside the caller's transaction, so the entries commit or
   * roll back with the change they describe. Only stores that share a
   * transaction with the application provide it.
   */
  writeInTransaction?: (args: {
    transaction: Transaction;
    entries: AuditEntry[];
  }) => Promise<void>;
};

/** Request-scoped values every entry recorded inside the scope inherits. */
export type AuditContext = {
  /** Read when an entry is built, so it sees an actor set after the scope opened. */
  getActor?: () => AuditActor | null;
  requestId?: string | null;
  ip?: string | null;
  userAgent?: string | null;
};
