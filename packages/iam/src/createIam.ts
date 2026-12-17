import { createRefusals } from './authorizer';
import {
  type CatalogModule,
  createPermissionCatalog,
  type PermissionCatalog,
} from './catalog';
import { createRowFilterCompiler } from './compileRowFilter';
import { createConditions } from './conditions';
import { createEvaluator } from './evaluation';
import { createResourceNames } from './resourceNames';
import { createPolicyValidator, type ResourceTypes } from './validation';

/** A deployment's modules, or a getter for a registry that changes at runtime. */
export type CatalogModules =
  readonly CatalogModule[] | (() => readonly CatalogModule[]);

/** The catalog of the current modules, rebuilt when the getter returns a new list. */
const catalogOf = (modules: CatalogModules): (() => PermissionCatalog) => {
  if (typeof modules !== 'function') {
    const catalog = createPermissionCatalog({ modules });
    return () => {
      return catalog;
    };
  }
  let built: {
    modules: readonly CatalogModule[];
    catalog: PermissionCatalog;
  } | null = null;
  return () => {
    const current = modules();
    if (built?.modules !== current) {
      built = {
        modules: current,
        catalog: createPermissionCatalog({ modules: current }),
      };
    }
    return built.catalog;
  };
};

export type IamConfig = {
  /** What every resource name starts with, such as `srn:`. */
  prefix: string;
  /** The root type whose names carry a path alias; omit for no aliases. */
  pathAliasRootType?: string;
  /** The prefix of the condition keys the platform supplies; `iam` by default. */
  namespace?: string;
  /** The variables a condition value may name, such as `iam:ActorId`. */
  variables?: readonly string[];
  /**
   * Families of condition keys the deployment supplies per check in its
   * `context`, such as `CallerContext` for `iam:CallerContext/<key>`.
   */
  requestContextFamilies?: readonly string[];
  /**
   * Every action the deployment enforces. A getter is read on every use; it
   * returns the same list until the registry changes.
   */
  modules: CatalogModules;
  /**
   * When present, a policy pattern naming another type is refused; a
   * predicate reads a registry that changes at runtime.
   */
  resourceTypes?: ResourceTypes;
  /** When present, a `denial.code` outside it is refused; a predicate as for `resourceTypes`. */
  denialCodes?: ResourceTypes;
};

export type Iam = ReturnType<typeof createIam>;

/** One deployment's IAM: its names, catalog, conditions, validator and evaluator. */
export const createIam = (config: IamConfig) => {
  const names = createResourceNames({
    prefix: config.prefix,
    pathAliasRootType: config.pathAliasRootType,
  });
  const conditions = createConditions({
    namespace: config.namespace ?? 'iam',
    variables: config.variables,
    requestContextFamilies: config.requestContextFamilies,
  });
  const catalog = catalogOf(config.modules);
  const { validatePolicyDocument } = createPolicyValidator({
    names,
    conditions,
    catalog,
    resourceTypes: config.resourceTypes,
    denialCodes: config.denialCodes,
  });
  const evaluator = createEvaluator({ names, conditions });
  const { findRefusal, policyGroupsAllow } = createRefusals({ evaluator });
  const { compileRowFilter } = createRowFilterCompiler({
    names,
    conditions,
    evaluator,
  });

  return {
    names,
    conditions,
    /** The catalog of the current modules. */
    get catalog() {
      return catalog();
    },
    evaluator,
    validatePolicyDocument,
    decideOnChain: evaluator.decideOnChain,
    findRefusal,
    policyGroupsAllow,
    compileRowFilter,
  };
};
