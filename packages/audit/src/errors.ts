export type AuditErrorCode =
  | 'AUDIT_BACKPRESSURE'
  | 'AUDIT_CLOSED'
  | 'AUDIT_INVALID_ENTRY'
  | 'AUDIT_NOT_TRANSACTIONAL'
  | 'AUDIT_WRITE_FAILED';

/** Every failure to record an entry. The caller must not report success. */
export class AuditError extends Error {
  readonly code: AuditErrorCode;

  constructor(args: {
    code: AuditErrorCode;
    message: string;
    cause?: unknown;
  }) {
    super(args.message, { cause: args.cause });
    this.name = 'AuditError';
    this.code = args.code;
  }
}

export const isAuditError = (error: unknown): error is AuditError => {
  return error instanceof AuditError;
};
