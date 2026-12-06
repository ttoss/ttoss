import { AsyncLocalStorage } from 'node:async_hooks';

import type { AuditContext } from './types';

type AuditScope = {
  context: AuditContext;
  explicitRecords: number;
};

const storage = new AsyncLocalStorage<AuditScope>();

/**
 * Runs `fn` with `context` applied to every entry recorded inside it, across
 * awaits. Nested scopes replace the outer one.
 */
export const runWithAuditContext = <T>(args: {
  context: AuditContext;
  fn: () => T;
}): T => {
  return storage.run({ context: args.context, explicitRecords: 0 }, args.fn);
};

export const getAuditContext = (): AuditContext | undefined => {
  return storage.getStore()?.context;
};

/** Entries recorded explicitly inside the current scope; 0 outside one. */
export const getExplicitRecordCount = (): number => {
  return storage.getStore()?.explicitRecords ?? 0;
};

export const countExplicitRecord = (): void => {
  const scope = storage.getStore();
  if (scope) {
    scope.explicitRecords += 1;
  }
};
