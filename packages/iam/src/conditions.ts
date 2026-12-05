import { matchGlob } from './glob';
import {
  type Condition,
  type ConditionOperator,
  type Effect,
  isConditionOperator,
  type PolicyDocument,
  type PolicySets,
} from './types';

const NAMESPACE = /^[a-z][a-z0-9]*$/;
const VARIABLE_PATTERN = /\$\{([^}]*)\}/g;

export type ConditionsConfig = {
  /** The prefix of the keys the platform supplies, such as `iam`. */
  namespace: string;
  /** The variables a condition value may name, such as `iam:ActorId`. */
  variables?: readonly string[];
};

export type Conditions = ReturnType<typeof createConditions>;

const compare = (args: {
  op: ConditionOperator;
  actual: string | undefined;
  expected: string;
}): boolean => {
  switch (args.op) {
    case 'StringEquals':
      return args.actual === args.expected;
    case 'StringNotEquals':
      return args.actual !== args.expected;
    case 'StringLike':
      return matchGlob({ pattern: args.expected, value: args.actual ?? '' });
  }
};

/**
 * Whether a condition key whose value the request cannot supply holds: a Deny
 * fails closed and applies, an Allow grants nothing.
 */
export const unsuppliedKeyHolds = (args: { effect: Effect }): boolean => {
  return args.effect === 'Deny';
};

export const hasUnboundVariable = (value: string): boolean => {
  return value.includes('${');
};

/** The keys a namespace supplies to a condition. */
const createConditionKeys = (namespace: string) => {
  const resourceTypeKey = `${namespace}:ResourceType`;
  /** Followed by a tag name, verbatim. */
  const resourceTagKeyPrefix = `${namespace}:ResourceTag/`;
  /** Followed by a tag name: the value the request writes for that tag. */
  const requestTagKeyPrefix = `${namespace}:RequestTag/`;

  const resourceTagKey = (tag: string): string => {
    return `${resourceTagKeyPrefix}${tag}`;
  };

  const requestTagKey = (tag: string): string => {
    return `${requestTagKeyPrefix}${tag}`;
  };

  /**
   * Whether `key` is an action key (`tasks:Transition`): one only the actions
   * declaring it supply, unlike the namespace's own family.
   */
  const isActionConditionKey = (key: string): boolean => {
    return !key.startsWith(`${namespace}:`);
  };

  /** Whether `key` is one the namespace supplies to every check that has it. */
  const isPlatformConditionKey = (key: string): boolean => {
    if (key === resourceTypeKey) return true;
    return [resourceTagKeyPrefix, requestTagKeyPrefix].some((prefix) => {
      return key.startsWith(prefix) && key.length > prefix.length;
    });
  };

  /**
   * Whether a statement in `sets` conditions on a request tag for one of
   * `keys`: asked before authorizing a write whose value for such a key is
   * not known yet, which no evaluation can answer.
   */
  const namesRequestTag = (args: {
    sets: PolicySets;
    keys: readonly string[];
  }): boolean => {
    const named = new Set(args.keys.map(requestTagKey));
    return args.sets
      .flat()
      .flatMap(({ document }) => {
        return document.statement;
      })
      .flatMap((statement) => {
        return Object.values(statement.condition ?? {});
      })
      .some((block) => {
        return Object.keys(block ?? {}).some((key) => {
          return named.has(key);
        });
      });
  };

  return {
    resourceTypeKey,
    resourceTagKeyPrefix,
    requestTagKeyPrefix,
    resourceTagKey,
    requestTagKey,
    isActionConditionKey,
    isPlatformConditionKey,
    namesRequestTag,
  };
};

const bindCondition = (args: {
  condition: Condition;
  bind: (value: string) => string;
}): Condition => {
  return Object.fromEntries(
    Object.entries(args.condition).map(([operator, block]) => {
      return [
        operator,
        Object.fromEntries(
          Object.entries(block ?? {}).map(([key, value]) => {
            return [key, args.bind(value)];
          })
        ),
      ];
    })
  );
};

/** The variables a namespace lets a condition value name. */
const createVariables = (variables: ReadonlySet<string>) => {
  /** The variables `value` names that the namespace does not supply. */
  const unknownVariables = (value: string): string[] => {
    return [...value.matchAll(VARIABLE_PATTERN)]
      .filter((match) => {
        return !variables.has(match[1]);
      })
      .map((match) => {
        return match[0];
      });
  };

  /**
   * `document` with each `${variable}` of `values` replaced; a `null` or
   * absent value leaves it unbound, so a Deny naming it applies and an Allow
   * grants nothing.
   */
  const bindVariables = (args: {
    document: PolicyDocument;
    values: Record<string, string | null | undefined>;
  }): PolicyDocument => {
    const bound = Object.entries(args.values).filter(
      (entry): entry is [string, string] => {
        return variables.has(entry[0]) && !!entry[1];
      }
    );
    if (bound.length === 0) return args.document;
    const bind = (value: string): string => {
      return bound.reduce((text, [variable, replacement]) => {
        return text.replaceAll(`\${${variable}}`, replacement);
      }, value);
    };
    return {
      statement: args.document.statement.map((statement) => {
        if (!statement.condition) return statement;
        return {
          ...statement,
          condition: bindCondition({ condition: statement.condition, bind }),
        };
      }),
    };
  };

  return { variables: [...variables], unknownVariables, bindVariables };
};

const evaluate = (args: {
  condition: Condition;
  context: Record<string, string>;
  effect: Effect;
  isActionConditionKey: (key: string) => boolean;
}): boolean => {
  const { condition, context } = args;
  const blocks: [string, Record<string, string> | undefined][] =
    Object.entries(condition);
  // An action key the check does not carry fails closed under either effect.
  const namesAbsentActionKey = blocks.some(([, block]) => {
    return Object.keys(block ?? {}).some((key) => {
      return args.isActionConditionKey(key) && !Object.hasOwn(context, key);
    });
  });
  if (namesAbsentActionKey) return unsuppliedKeyHolds({ effect: args.effect });
  return blocks.every(([op, block]) => {
    return Object.entries(block ?? {}).every(([key, expected]) => {
      // An operator nothing knows, like an unbound variable, has no comparison.
      if (!isConditionOperator(op) || hasUnboundVariable(expected)) {
        return unsuppliedKeyHolds({ effect: args.effect });
      }
      return compare({ op, actual: context[key], expected });
    });
  });
};

/** The condition keys, variables and evaluation of one namespace. */
export const createConditions = (config: ConditionsConfig) => {
  const { namespace } = config;
  if (!NAMESPACE.test(namespace)) {
    throw new Error(`namespace '${namespace}' must match ${NAMESPACE.source}`);
  }
  const variables = new Set(config.variables ?? []);
  for (const variable of variables) {
    if (!variable.startsWith(`${namespace}:`)) {
      throw new Error(`variable '${variable}' is not in '${namespace}:'`);
    }
  }
  const keys = createConditionKeys(namespace);

  const evaluateCondition = (args: {
    condition: Condition;
    context: Record<string, string>;
    /** The statement's effect, which decides a condition on an absent key. */
    effect: Effect;
  }): boolean => {
    return evaluate({
      ...args,
      isActionConditionKey: keys.isActionConditionKey,
    });
  };

  return {
    namespace,
    ...keys,
    ...createVariables(variables),
    evaluateCondition,
  };
};
