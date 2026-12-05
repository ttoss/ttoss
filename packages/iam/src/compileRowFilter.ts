/**
 * Compiles policy sets into the `RowFilter` of one listed type: a row passes
 * exactly when `decideOnChain` allows the action on that row's chain.
 */
import type { Conditions } from './conditions';
import type { Evaluator, ResourceLink } from './evaluation';
import { matchGlob } from './glob';
import type { ResourceNames } from './resourceNames';
import {
  ALL,
  and,
  NONE,
  not,
  or,
  type RowFilter,
  type TagSource,
} from './rowFilter';
import { matchRows, type RowFragment, type RowScope } from './rowPattern';
import {
  type Condition,
  isConditionOperator,
  type PolicySets,
  type Statement,
} from './types';

export type ListedRows = {
  /** The node every listed row sits under, such as `{ type: 'project', id }`. */
  root: { type: string; id: string };
  resourceType: string;
  /**
   * The parent every listed row sits under, for a type nested in one; with no
   * `id`, rows of every parent of that type. `tags` is that one parent's bag.
   */
  parent?: { type: string; id?: string; tags?: Record<string, string> | null };
  /** Whether rows carry a path alias under `root`. */
  hasPath?: boolean;
  /** Whether rows carry their own tag bag. */
  rowTagged?: boolean;
  /** Whether the parent type carries a tag bag. */
  parentTagged?: boolean;
  /** The live links of `root`, as `decideOnChain` reads them for its rows. */
  links?: readonly ResourceLink[];
};

/** Whose tags one pass reads: a row's own, its parent's, or one shared bag. */
type TagPass = TagSource | Record<string, string>;

const tagPassesOf = (list: ListedRows): TagPass[] => {
  const rowPass: TagPass = list.rowTagged ? 'row' : {};
  if (!list.parent || !list.parentTagged) return [rowPass];
  const parentPass: TagPass =
    list.parent.id === undefined ? 'parent' : (list.parent.tags ?? {});
  return list.rowTagged ? [parentPass, 'row'] : [parentPass];
};

const fragmentFilter = (fragment: RowFragment): RowFilter => {
  if ('pathRegex' in fragment) {
    return { kind: 'path', regex: fragment.pathRegex };
  }
  return and([
    fragment.id === undefined
      ? ALL
      : { kind: 'id', field: 'id', glob: fragment.id },
    fragment.parentId === undefined
      ? ALL
      : { kind: 'id', field: 'parentId', glob: fragment.parentId },
  ]);
};

type Context = {
  names: ResourceNames;
  conditions: Conditions;
  evaluator: Evaluator;
  list: ListedRows;
  scope: RowScope;
  links: readonly ResourceLink[];
  action: string;
};

const linkCarries = (link: ResourceLink, action: string): boolean => {
  return (
    link.actions === undefined ||
    link.actions.some((pattern) => {
      return matchGlob({ pattern, value: action });
    })
  );
};

/** The rows a statement's patterns reach, as `chainMatches` decides each row. */
const resourceFilter = (args: {
  context: Context;
  statement: Statement;
}): RowFilter => {
  const { names, scope, links, action } = args.context;
  return or(
    (args.statement.resource ?? ['*']).map((pattern) => {
      // A Deny fails closed on a pattern nothing can read.
      if (args.statement.effect === 'Deny' && names.patternError(pattern)) {
        return ALL;
      }
      const throughLink = links.some((link) => {
        return (
          linkCarries(link, action) &&
          names.matchPattern({ pattern, name: link.ancestor })
        );
      });
      if (throughLink) return ALL;
      const match = matchRows({ names, pattern, scope });
      return match === 'all' ? ALL : or(match.map(fragmentFilter));
    })
  );
};

type Entry = { op: string; key: string; expected: string };

const entriesOf = (condition: Condition): Entry[] => {
  const blocks: [string, Record<string, string> | undefined][] =
    Object.entries(condition);
  return blocks.flatMap(([op, block]) => {
    return Object.entries(block ?? {}).map(([key, expected]) => {
      return { op, key, expected };
    });
  });
};

/** One resource-tag condition as a filter over a pass's tags. */
const tagFilter = (args: {
  context: Context;
  statement: Statement;
  entry: Entry;
  pass: TagPass;
}): RowFilter => {
  const { conditions } = args.context;
  const { op, key, expected } = args.entry;
  const single = { [op]: { [key]: expected } };
  const tag = key.slice(conditions.resourceTagKeyPrefix.length);
  if (
    !isConditionOperator(op) ||
    typeof args.pass !== 'string' ||
    expected.includes('${')
  ) {
    // A shared bag, a variable nothing bound or an operator nothing knows: no
    // row changes the answer.
    const bag = typeof args.pass === 'string' ? {} : args.pass;
    const context = Object.fromEntries(
      Object.entries(bag).map(([name, value]) => {
        return [conditions.resourceTagKey(name), value];
      })
    );
    const holds = conditions.evaluateCondition({
      condition: single,
      context,
      effect: args.statement.effect,
    });
    return holds ? ALL : NONE;
  }
  const source = args.pass;
  if (op === 'StringLike') {
    return { kind: 'tagLike', source, key: tag, pattern: expected };
  }
  const equals: RowFilter = {
    kind: 'tagEquals',
    source,
    key: tag,
    value: expected,
  };
  return op === 'StringNotEquals' ? not(equals) : equals;
};

/** The rows a statement's condition holds for in one pass. */
const conditionFilter = (args: {
  context: Context;
  statement: Statement;
  pass: TagPass;
}): RowFilter => {
  const { condition, effect } = args.statement;
  if (!condition) return ALL;
  const { conditions, list } = args.context;
  const entries = entriesOf(condition);
  // A list supplies no action key, which decides the whole condition.
  if (
    entries.some(({ key }) => {
      return conditions.isActionConditionKey(key);
    })
  ) {
    return effect === 'Deny' ? ALL : NONE;
  }
  const isTag = (entry: Entry): boolean => {
    return entry.key.startsWith(conditions.resourceTagKeyPrefix);
  };
  const staticHold = entries
    .filter((entry) => {
      return !isTag(entry);
    })
    .every(({ op, key, expected }) => {
      return conditions.evaluateCondition({
        condition: { [op]: { [key]: expected } },
        context: { [conditions.resourceTypeKey]: list.resourceType },
        effect,
      });
    });
  if (!staticHold) return NONE;
  return and(
    entries.filter(isTag).map((entry) => {
      return tagFilter({ ...args, entry });
    })
  );
};

/** The rows one policy set allows in one pass. */
const setFilter = (args: {
  context: Context;
  policies: PolicySets[number];
  pass: TagPass;
}): RowFilter => {
  const { context, pass } = args;
  const rootChain = {
    name: context.names.buildName({ steps: [context.list.root] }),
    links: context.links,
    tagBags: [],
  };
  const allows: RowFilter[] = [];
  const denies: RowFilter[] = [];
  for (const { owner, document } of args.policies) {
    for (const statement of document.statement) {
      const named = statement.action.some((pattern) => {
        return matchGlob({ pattern, value: context.action });
      });
      if (!named) continue;
      if (
        statement.effect === 'Allow' &&
        !context.evaluator.withinReach({
          owner,
          chain: rootChain,
          action: context.action,
        })
      ) {
        continue;
      }
      const filter = and([
        resourceFilter({ context, statement }),
        conditionFilter({ context, statement, pass }),
      ]);
      (statement.effect === 'Deny' ? denies : allows).push(filter);
    }
  }
  return and([or(allows), not(or(denies))]);
};

/** Compiles policy sets into the filter of the rows of `list` they allow `action` on. */
export const createRowFilterCompiler = (args: {
  names: ResourceNames;
  conditions: Conditions;
  evaluator: Evaluator;
}) => {
  const compileRowFilter = (check: {
    policies: PolicySets;
    action: string;
    list: ListedRows;
  }): RowFilter => {
    const { list } = check;
    if (check.policies.length === 0) return NONE;
    const context: Context = {
      ...args,
      list,
      action: check.action,
      links: list.links ?? [],
      scope: {
        root: list.root,
        parent: list.parent && { type: list.parent.type, id: list.parent.id },
        resourceType: list.resourceType,
        hasPath: list.hasPath ?? false,
      },
    };
    const passes = tagPassesOf(list);
    return and(
      check.policies.flatMap((policies) => {
        return passes.map((pass) => {
          return setFilter({ context, policies, pass });
        });
      })
    );
  };

  return { compileRowFilter };
};
