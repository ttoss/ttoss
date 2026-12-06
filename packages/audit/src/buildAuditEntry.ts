import { randomUUID } from 'node:crypto';

import { AuditError } from './errors';
import type {
  AuditActor,
  AuditContext,
  AuditEntry,
  AuditEntryInput,
  AuditFinalOutcome,
  AuditOutcome,
  AuditResource,
} from './types';

const FINAL_OUTCOMES: readonly AuditFinalOutcome[] = [
  'success',
  'failure',
  'denied',
];

const invalid = (message: string): AuditError => {
  return new AuditError({ code: 'AUDIT_INVALID_ENTRY', message });
};

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
};

const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === 'string' && value.trim() !== '';
};

/** Copies `{ type, id }` only, so no extra field of the caller's object is stored. */
const toReference = (args: {
  field: string;
  value: AuditActor | AuditResource | null;
}): { type: string; id: string } | null => {
  if (args.value === null) {
    return null;
  }
  if (
    !isPlainObject(args.value) ||
    !isNonEmptyString(args.value.type) ||
    !isNonEmptyString(args.value.id)
  ) {
    throw invalid(
      `${args.field} must be null or { type, id } of non-empty strings`
    );
  }
  return { type: args.value.type, id: args.value.id };
};

const toOutcome = (
  outcome: AuditFinalOutcome = 'success'
): AuditFinalOutcome => {
  if (!FINAL_OUTCOMES.includes(outcome)) {
    throw invalid(`outcome must be one of ${FINAL_OUTCOMES.join(', ')}`);
  }
  return outcome;
};

const toOccurredAt = (args: { value: Date | undefined; now: () => Date }) => {
  const occurredAt = args.value ?? args.now();
  if (!(occurredAt instanceof Date) || Number.isNaN(occurredAt.getTime())) {
    throw invalid('occurredAt must be a valid Date');
  }
  return occurredAt;
};

const toMetadata = (
  metadata: Record<string, unknown> | null | undefined
): Record<string, unknown> | null => {
  if (metadata === undefined || metadata === null) {
    return null;
  }
  if (!isPlainObject(metadata)) {
    throw invalid('metadata must be null or a plain object');
  }
  return metadata;
};

/** Absent means inherit; `null` is an explicit value that overrides. */
const inherit = (
  explicit: string | null | undefined,
  inherited: string | null | undefined
): string | null => {
  return explicit === undefined ? (inherited ?? null) : explicit;
};

const actorOf = (args: {
  input: AuditEntryInput;
  context: AuditContext | undefined;
}): AuditActor | null => {
  if (args.input.actor !== undefined) {
    return args.input.actor;
  }
  return args.context?.getActor?.() ?? null;
};

export const buildAuditEntry = (args: {
  input: AuditEntryInput;
  context: AuditContext | undefined;
  now: () => Date;
  generateId: () => string;
  /** Set by `begin` (`pending`); otherwise taken from `input.outcome`. */
  outcome?: AuditOutcome;
  intentId?: string;
}): AuditEntry => {
  const { input, context } = args;
  if (!isNonEmptyString(input.action)) {
    throw invalid('action must be a non-empty string');
  }
  return {
    id: args.generateId(),
    occurredAt: toOccurredAt({ value: input.occurredAt, now: args.now }),
    action: input.action,
    outcome: args.outcome ?? toOutcome(input.outcome),
    actor: toReference({ field: 'actor', value: actorOf({ input, context }) }),
    resource: toReference({ field: 'resource', value: input.resource ?? null }),
    requestId: inherit(input.requestId, context?.requestId),
    ip: inherit(input.ip, context?.ip),
    userAgent: inherit(input.userAgent, context?.userAgent),
    metadata: toMetadata(input.metadata),
    intentId: args.intentId ?? null,
  };
};

export const defaultGenerateId = (): string => {
  return randomUUID();
};
