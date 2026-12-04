/**
 * Decides an action on a resource from its ancestry: a pattern matching the
 * name, any ancestor or a live link reaches it; an `Allow` acts only within
 * its owner's reach; a `Deny` applies wherever it matches; every tagged node
 * is evaluated with its own bag and each must allow.
 */
import type { Conditions } from './conditions';
import { matchGlob } from './glob';
import type { ResourceNames } from './resourceNames';
import type {
  OwnedPolicy,
  PolicyDecision,
  PolicyOwner,
  Statement,
} from './types';

/**
 * A live ancestor outside the name, such as a project's current group or the
 * grantee of an accepted share, carrying only its link's actions.
 */
export type ResourceLink = { ancestor: string; actions?: readonly string[] };

export type ResourceChain = {
  /** The identity name. */
  name: string;
  /** Other names of the same resource, such as its path alias. */
  aliases?: readonly string[];
  /** The resource's type, required when `name` is a path alias. */
  resourceType?: string;
  links: readonly ResourceLink[];
  /** One bag per tagged node of the chain, an empty bag included. */
  tagBags: readonly Record<string, string>[];
};

export type Evaluator = ReturnType<typeof createEvaluator>;

const linkCarries = (link: ResourceLink, action: string): boolean => {
  return (
    link.actions === undefined ||
    link.actions.some((pattern) => {
      return matchGlob({ pattern, value: action });
    })
  );
};

/** The names a check on `action` reaches through: the names and its usable links. */
const reachedNames = (chain: ResourceChain, action: string): string[] => {
  return [
    chain.name,
    ...(chain.aliases ?? []),
    ...chain.links
      .filter((link) => {
        return linkCarries(link, action);
      })
      .map((link) => {
        return link.ancestor;
      }),
  ];
};

/** Where a pattern or an owner reaches. */
const createReach = (names: ResourceNames) => {
  /** The name an owner's reach is rooted at; `null` for `top`, which reaches everything. */
  const ownerRoot = (owner: PolicyOwner): string | null => {
    if (owner === 'top') return null;
    return names.buildName({ steps: [{ type: owner.type, id: owner.id }] });
  };

  /** True when the resource sits within the owner's reach for `action`. */
  const withinReach = (check: {
    owner: PolicyOwner;
    chain: ResourceChain;
    action: string;
  }): boolean => {
    const root = ownerRoot(check.owner);
    if (root === null) return true;
    return reachedNames(check.chain, check.action).some((name) => {
      return names.matchPattern({ pattern: root, name });
    });
  };

  /** True when `pattern` reaches the resource for `action`. */
  const chainMatches = (check: {
    pattern: string;
    chain: ResourceChain;
    action: string;
  }): boolean => {
    return reachedNames(check.chain, check.action).some((name) => {
      return names.matchPattern({ pattern: check.pattern, name });
    });
  };

  return { ownerRoot, withinReach, chainMatches };
};

const tagContext = (args: {
  conditions: Conditions;
  leafType: string;
  bag: Record<string, string>;
  base: Record<string, string>;
}): Record<string, string> => {
  const context: Record<string, string> = {
    ...args.base,
    [args.conditions.resourceTypeKey]: args.leafType,
  };
  for (const [key, value] of Object.entries(args.bag)) {
    context[args.conditions.resourceTagKey(key)] = value;
  }
  return context;
};

/** The type a chain is decided as; a path alias names a place, so its chain states it. */
const chainLeafType = (args: {
  names: ResourceNames;
  chain: ResourceChain;
}): string | undefined => {
  const parsed = args.names.parseName(args.chain.name);
  if (!parsed.ok) return undefined;
  return parsed.value.kind === 'alias'
    ? args.chain.resourceType
    : args.names.leafType(parsed.value);
};

export const createEvaluator = (args: {
  names: ResourceNames;
  conditions: Conditions;
}) => {
  const { names, conditions } = args;
  const reach = createReach(names);
  const { withinReach, chainMatches } = reach;

  const statementApplies = (check: {
    statement: Statement;
    chain: ResourceChain;
    action: string;
    context: Record<string, string>;
  }): boolean => {
    const { statement, chain, action } = check;
    const actionMatches = statement.action.some((pattern) => {
      return matchGlob({ pattern, value: action });
    });
    if (!actionMatches) return false;
    const resources = statement.resource ?? ['*'];
    const resourceMatches = resources.some((pattern) => {
      // A Deny fails closed on a pattern nothing can read.
      if (statement.effect === 'Deny' && names.patternError(pattern)) {
        return true;
      }
      return chainMatches({ pattern, chain, action });
    });
    if (!resourceMatches) return false;
    return (
      !statement.condition ||
      conditions.evaluateCondition({
        condition: statement.condition,
        context: check.context,
        effect: statement.effect,
      })
    );
  };

  const decideOnce = (check: {
    policies: readonly OwnedPolicy[];
    chain: ResourceChain;
    action: string;
    context: Record<string, string>;
  }): PolicyDecision => {
    let allowed = false;
    for (const { owner, document } of check.policies) {
      for (const statement of document.statement) {
        if (!statementApplies({ statement, ...check })) continue;
        if (statement.effect === 'Deny') {
          return { allowed: false, denial: statement.denial ?? null };
        }
        allowed = allowed || withinReach({ owner, ...check });
      }
    }
    return { allowed, denial: null };
  };

  /**
   * Every tagged node's evaluation must allow; the first refusal decides. A
   * path alias names a place, not a type, so a chain named by one alone
   * states its type or is refused.
   */
  const decideOnChain = (check: {
    policies: readonly OwnedPolicy[];
    chain: ResourceChain;
    action: string;
    context?: Record<string, string>;
  }): PolicyDecision => {
    const leafType = chainLeafType({ names, chain: check.chain });
    if (leafType === undefined) return { allowed: false, denial: null };
    const bags = check.chain.tagBags.length > 0 ? check.chain.tagBags : [{}];
    for (const bag of bags) {
      const context = tagContext({
        conditions,
        leafType,
        bag,
        base: check.context ?? {},
      });
      const decision = decideOnce({ ...check, context });
      if (!decision.allowed) return decision;
    }
    return { allowed: true, denial: null };
  };

  return { ...reach, decideOnChain };
};
