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
   * `id`, rows of every parent of that type. `tags` and `systemTags` are that
   * one parent's bags.
   */
  parent?: {
    type: string;
    id?: string;
    tags?: Record<string, string> | null;
    systemTags?: Record<string, string> | null;
  };
  /** Whether rows carry a path alias under `root`. */
  hasPath?: boolean;
  /** Whether rows carry their own tag bag. */
  rowTagged?: boolean;
  /** Whether the parent type carries a tag bag. */
  parentTagged?: boolean;
  /** Whether rows carry their own system-tag bag. */
  rowSystemTagged?: boolean;
  /** Whether the parent type carries a system-tag bag. */
  parentSystemTagged?: boolean;
  /** The live links of `root`, as `decideOnChain` reads them for its rows. */
  links?: readonly ResourceLink[];
};

/** Where one bag is read: a column of the row, or one bag shared by every row. */
type BagSource = TagSource | Record<string, string>;

/** One tagged node of every listed row's chain: its tags and its system tags. */
type TagPass = { tags: BagSource; systemTags: BagSource };

/** A bag the type lacks is empty; one parent's is shared; else each row's column. */
const bagSource = (args: {
  carried?: boolean;
  shared?: { bag?: Record<string, string> | null };
  column: TagSource;
}): BagSource => {
  if (!args.carried) return {};
  return args.shared ? (args.shared.bag ?? {}) : args.column;
};

const tagPassesOf = (list: ListedRows): TagPass[] => {
  const rowPass: TagPass = {
    tags: bagSource({ carried: list.rowTagged, column: 'row' }),
    systemTags: bagSource({
      carried: list.rowSystemTagged,
      column: 'rowSystem',
    }),
  };
  const { parent } = list;
  if (!parent || !(list.parentTagged || list.parentSystemTagged)) {
    return [rowPass];
  }
  const one = parent.id !== undefined;
  const parentPass: TagPass = {
    tags: bagSource({
      carried: list.parentTagged,
      shared: one ? { bag: parent.tags } : undefined,
      column: 'parent',
    }),
    systemTags: bagSource({
      carried: list.parentSystemTagged,
      shared: one ? { bag: parent.systemTags } : undefined,
      column: 'parentSystem',
    }),
  };
  return list.rowTagged || list.rowSystemTagged
    ? [parentPass, rowPass]
    : [parentPass];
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
  /** What the list request supplies, such as its request-context keys. */
  requestContext: Record<string, string>;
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

type TagFamily = {
  bag: keyof TagPass;
  tag: string;
  keyOf: (tag: string) => string;
};

/** Which bag of a pass a tag key reads, and how to name a tag of it as a key. */
const tagFamilyOf = (args: {
  conditions: Conditions;
  key: string;
}): TagFamily | null => {
  const { conditions, key } = args;
  if (key.startsWith(conditions.systemTagKeyPrefix)) {
    return {
      bag: 'systemTags',
      tag: key.slice(conditions.systemTagKeyPrefix.length),
      keyOf: conditions.systemTagKey,
    };
  }
  if (key.startsWith(conditions.resourceTagKeyPrefix)) {
    return {
      bag: 'tags',
      tag: key.slice(conditions.resourceTagKeyPrefix.length),
      keyOf: conditions.resourceTagKey,
    };
  }
  return null;
};

/** One resource-tag or system-tag condition as a filter over a pass's bag. */
const tagFilter = (args: {
  context: Context;
  statement: Statement;
  entry: Entry;
  family: TagFamily;
  pass: TagPass;
}): RowFilter => {
  const { conditions } = args.context;
  const { op, key, expected } = args.entry;
  const { family } = args;
  const single = { [op]: { [key]: expected } };
  const { tag } = family;
  const source = args.pass[family.bag];
  if (
    !isConditionOperator(op) ||
    typeof source !== 'string' ||
    expected.includes('${')
  ) {
    // A shared bag, a variable nothing bound or an operator nothing knows: no
    // row changes the answer.
    const bag = typeof source === 'string' ? {} : source;
    const context = Object.fromEntries(
      Object.entries(bag).map(([name, value]) => {
        return [family.keyOf(name), value];
      })
    );
    const holds = conditions.evaluateCondition({
      condition: single,
      context,
      effect: args.statement.effect,
    });
    return holds ? ALL : NONE;
  }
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
  const { requestContext } = args.context;
  // A list supplies no action key, and an absent request-context key is
  // unsupplied: either decides the whole condition, as evaluation does.
  if (
    entries.some(({ key }) => {
      return (
        conditions.isActionConditionKey(key) ||
        (conditions.isRequestContextKey(key) &&
          !Object.hasOwn(requestContext, key))
      );
    })
  ) {
    return effect === 'Deny' ? ALL : NONE;
  }
  const families = entries.map((entry) => {
    return tagFamilyOf({ conditions, key: entry.key });
  });
  // Decided once per request: the same for every row.
  const staticContext = {
    ...requestContext,
    [conditions.resourceTypeKey]: list.resourceType,
  };
  const staticHold = entries
    .filter((_entry, i) => {
      return families[i] === null;
    })
    .every(({ op, key, expected }) => {
      return conditions.evaluateCondition({
        condition: { [op]: { [key]: expected } },
        context: staticContext,
        effect,
      });
    });
  if (!staticHold) return NONE;
  return and(
    entries.flatMap((entry, i) => {
      const family = families[i];
      return family ? [tagFilter({ ...args, entry, family })] : [];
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
    /** The list request's context, as `decideOnChain` takes it. */
    context?: Record<string, string>;
  }): RowFilter => {
    const { list } = check;
    if (check.policies.length === 0) return NONE;
    const context: Context = {
      ...args,
      list,
      action: check.action,
      requestContext: check.context ?? {},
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
