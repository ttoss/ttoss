import type { Evaluator, ResourceChain, ResourceLink } from './evaluation';
import type { PolicyDenial, PolicyOwner, PolicySets } from './types';

/** Policy sets grouped by the principal they belong to, so a refusal names it. */
export type LabeledPolicySets<
  Principal,
  Owner extends PolicyOwner = PolicyOwner,
> = {
  principal: Principal;
  sets: PolicySets<Owner>;
}[];

/** Who refused a check and the denial of the `Deny` that decided it. */
export type Refusal<Principal> = {
  principal: Principal;
  denial: PolicyDenial | null;
};

export type AuthorizationCheck = {
  action: string;
  /** The resource's identity name. */
  resource?: string;
  /** The resource's other names, such as a path alias. */
  resources?: string[];
  /** The resource's type, required when its first name is a path alias. */
  resourceType?: string;
  /** One bag per tagged node of the resource's chain. */
  tagBags?: readonly Record<string, string>[];
  /**
   * The system tags of the same nodes, in the same order; without `tagBags`,
   * each pairs with an empty tag bag.
   */
  systemTagBags?: readonly Record<string, string>[];
  context?: Record<string, string>;
};

export const unlabelPolicySets = <
  Principal,
  Owner extends PolicyOwner = PolicyOwner,
>(
  labeled: LabeledPolicySets<Principal, Owner>
): PolicySets<Owner> => {
  return labeled.flatMap(({ sets }) => {
    return sets;
  });
};

const refusalKey = (action: string, resource?: string): string => {
  return resource === undefined ? action : `${action}\n${resource}`;
};

export const createRefusals = (args: { evaluator: Evaluator }) => {
  /**
   * The first group refusing the check, with the denial of the `Deny` that
   * decided it. A group holding no set allows nothing, as one holding an
   * empty set; so does a check that names no resource.
   */
  const findRefusal = <Principal>(check: {
    groups: LabeledPolicySets<Principal>;
    chain: ResourceChain | null;
    action: string;
    context?: Record<string, string>;
  }): Refusal<Principal> | undefined => {
    for (const { principal, sets } of check.groups) {
      if (sets.length === 0 || check.chain === null) {
        return { principal, denial: null };
      }
      for (const policies of sets) {
        const decision = args.evaluator.decideOnChain({
          policies,
          chain: check.chain,
          action: check.action,
          context: check.context,
        });
        if (!decision.allowed) return { principal, denial: decision.denial };
      }
    }
    return undefined;
  };

  /** Whether `groups` allow the check, without recording a refusal. */
  const policyGroupsAllow = <Principal>(check: {
    groups: LabeledPolicySets<Principal>;
    chain: ResourceChain | null;
    action: string;
    context?: Record<string, string>;
  }): boolean => {
    return findRefusal(check) === undefined;
  };

  return { findRefusal, policyGroupsAllow };
};

/**
 * An authorizer over labeled policy sets that must each allow a check.
 * `getSets` is read per check, so a revoked policy takes effect on the next
 * one; `refusedBy` names the first group that refused a check and its denial.
 */
export const createAuthorizer = <
  Principal,
  Check extends AuthorizationCheck = AuthorizationCheck,
>(args: {
  evaluator: Evaluator;
  getSets: (check: Check) => Promise<LabeledPolicySets<Principal>>;
  /** The live links of a name; none when omitted. */
  loadLinks?: (link: { name: string; check: Check }) => Promise<ResourceLink[]>;
  /** The name a check naming no resource is decided on; refused when omitted. */
  defaultResource?: (check: Check) => string | undefined;
}) => {
  const { findRefusal } = createRefusals({ evaluator: args.evaluator });
  const refusals = new Map<string, Refusal<Principal>>();

  const checkedNames = (check: Check): string[] => {
    const names = [
      ...(check.resource === undefined ? [] : [check.resource]),
      ...(check.resources ?? []),
    ];
    if (names.length > 0) return names;
    const fallback = args.defaultResource?.(check);
    return fallback === undefined ? [] : [fallback];
  };

  const chainOf = async (check: Check): Promise<ResourceChain | null> => {
    const [name, ...aliases] = checkedNames(check);
    if (name === undefined) return null;
    return {
      name,
      aliases,
      resourceType: check.resourceType,
      links: args.loadLinks ? await args.loadLinks({ name, check }) : [],
      tagBags:
        check.tagBags ??
        (check.systemTagBags ?? []).map(() => {
          return {};
        }),
      systemTagBags: check.systemTagBags,
    };
  };

  const isAllowed = async (check: Check): Promise<boolean> => {
    const [groups, chain] = await Promise.all([
      args.getSets(check),
      chainOf(check),
    ]);
    const refusal = findRefusal({
      groups,
      chain,
      action: check.action,
      context: check.context,
    });
    if (!refusal) return true;
    for (const name of [undefined, ...checkedNames(check)]) {
      refusals.set(refusalKey(check.action, name), refusal);
    }
    return false;
  };

  /** The refusal recorded for `action` on `resource`, else for `action` alone. */
  const refusedBy = (query: {
    action: string;
    resource: string | null;
  }): Refusal<Principal> | undefined => {
    return (
      (query.resource === null
        ? undefined
        : refusals.get(refusalKey(query.action, query.resource))) ??
      refusals.get(refusalKey(query.action))
    );
  };

  return { isAllowed, refusedBy };
};
