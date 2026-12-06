import { AsyncLocalStorage } from 'node:async_hooks';

import type { AuditContext } from './types';

const storage = new AsyncLocalStorage<AuditContext>();

/**
 * Runs `fn` with `context` applied to every entry recorded inside it, across
 * awaits. Nested scopes replace the outer one.
 */
export const runWithAuditContext = <T>(args: {
  context: AuditContext;
  fn: () => T;
}): T => {
  return storage.run(args.context, args.fn);
};

export const getAuditContext = (): AuditContext | undefined => {
  return storage.getStore();
};
