import { createRefusals } from './authorizer';
import { type CatalogModule, createPermissionCatalog } from './catalog';
import { createRowFilterCompiler } from './compileRowFilter';
import { createConditions } from './conditions';
import { createEvaluator } from './evaluation';
import { createResourceNames } from './resourceNames';
import { createPolicyValidator, type ResourceTypes } from './validation';

export type IamConfig = {
  /** What every resource name starts with, such as `srn:`. */
  prefix: string;
  /** The root type whose names carry a path alias; omit for no aliases. */
  pathAliasRootType?: string;
  /** The prefix of the condition keys the platform supplies; `iam` by default. */
  namespace?: string;
  /** The variables a condition value may name, such as `iam:ActorId`. */
  variables?: readonly string[];
  /** Every action the deployment enforces. */
  modules: readonly CatalogModule[];
  /**
   * When present, a policy pattern naming another type is refused; a
   * predicate reads a registry that changes at runtime.
   */
  resourceTypes?: ResourceTypes;
  /** When present, a `denial.code` outside it is refused. */
  denialCodes?: readonly string[];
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
  });
  const catalog = createPermissionCatalog({ modules: config.modules });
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
    catalog,
    evaluator,
    validatePolicyDocument,
    decideOnChain: evaluator.decideOnChain,
    findRefusal,
    policyGroupsAllow,
    compileRowFilter,
  };
};
