import { matchGlob } from './glob';

const MODULE = /^[a-zA-Z0-9_-]+$/;
const ACTION = /^([a-zA-Z0-9_-]+):([a-zA-Z0-9_-]+)$/;
const MODULE_WILDCARD = /^([a-zA-Z0-9_-]+):\*$/;

export type CatalogAction = {
  /** `module:Operation`. */
  action: string;
  /** The API operation the action guards, when it guards one. */
  operationId?: string;
  description?: string;
  /** The action keys (`tasks:Transition`) this action supplies to a condition. */
  conditionKeys?: readonly string[];
};

export type CatalogModule = {
  module: string;
  actions: readonly CatalogAction[];
};

export type PermissionCatalog = ReturnType<typeof createPermissionCatalog>;

/** Whether `action` is spelled as `*`, `module:*` or `module:Operation`. */
export const isActionShape = (action: string): boolean => {
  return action === '*' || MODULE_WILDCARD.test(action) || ACTION.test(action);
};

type CatalogIndex = {
  modules: Map<string, CatalogModule>;
  actions: Map<string, CatalogAction>;
  operations: Map<string, string>;
  keys: Map<string, ReadonlySet<string>>;
};

const indexAction = (args: {
  index: CatalogIndex;
  module: string;
  entry: CatalogAction;
}): void => {
  const { index, entry } = args;
  const match = ACTION.exec(entry.action);
  if (!match || match[1] !== args.module) {
    throw new Error(
      `action '${entry.action}' must be '${args.module}:<Operation>'`
    );
  }
  if (entry.operationId !== undefined) {
    const known = index.operations.get(entry.operationId);
    if (known !== undefined && known !== entry.action) {
      throw new Error(
        `operation '${entry.operationId}' maps to '${known}' and '${entry.action}'`
      );
    }
    index.operations.set(entry.operationId, entry.action);
  }
  index.actions.set(entry.action, entry);
  index.keys.set(
    entry.action,
    new Set([
      ...(index.keys.get(entry.action) ?? []),
      ...(entry.conditionKeys ?? []),
    ])
  );
};

const indexCatalog = (modules: readonly CatalogModule[]): CatalogIndex => {
  const index: CatalogIndex = {
    modules: new Map(),
    actions: new Map(),
    operations: new Map(),
    keys: new Map(),
  };
  for (const mod of modules) {
    if (!MODULE.test(mod.module)) {
      throw new Error(`module '${mod.module}' must match ${MODULE.source}`);
    }
    if (index.modules.has(mod.module)) {
      throw new Error(`module '${mod.module}' is declared twice`);
    }
    index.modules.set(mod.module, mod);
    for (const entry of mod.actions) {
      indexAction({ index, module: mod.module, entry });
    }
  }
  return index;
};

/**
 * Every action a deployment enforces. What it does not list is unknown, so a
 * typo in a `Deny` is refused at authoring instead of never matching.
 */
export const createPermissionCatalog = (args: {
  modules: readonly CatalogModule[];
}) => {
  const { modules, actions, operations, keys } = indexCatalog(args.modules);

  const listActions = (): string[] => {
    return [...actions.keys()].sort();
  };

  const listModules = (): string[] => {
    return [...modules.keys()].sort();
  };

  /**
   * True when `action` names an enforceable permission: `*`, `module:*` for a
   * listed module, or a listed `module:Operation`.
   */
  const isKnownAction = (action: string): boolean => {
    if (action === '*') return true;
    const wildcard = MODULE_WILDCARD.exec(action);
    if (wildcard) return modules.has(wildcard[1]);
    return actions.has(action);
  };

  /** The listed actions `pattern` reaches; `null` when its module is not listed. */
  const actionsMatching = (pattern: string): string[] | null => {
    if (pattern === '*') return listActions();
    const module = /^([a-zA-Z0-9_-]+):/.exec(pattern)?.[1];
    if (module === undefined || !modules.has(module)) return null;
    return listActions().filter((action) => {
      return matchGlob({ pattern, value: action });
    });
  };

  const actionForOperation = (operationId: string): string | undefined => {
    return operations.get(operationId);
  };

  /** The action keys `action` supplies to a condition; empty when it declares none. */
  const conditionKeysOf = (action: string): ReadonlySet<string> => {
    return keys.get(action) ?? new Set();
  };

  /** Every action key a listed action declares, sorted. */
  const listActionConditionKeys = (): string[] => {
    return [
      ...new Set(
        [...keys.values()].flatMap((set) => {
          return [...set];
        })
      ),
    ].sort();
  };

  const describeAction = (action: string): CatalogAction | undefined => {
    return actions.get(action);
  };

  return {
    listActions,
    listModules,
    isKnownAction,
    actionsMatching,
    actionForOperation,
    conditionKeysOf,
    listActionConditionKeys,
    describeAction,
  };
};
