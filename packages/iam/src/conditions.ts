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
const FAMILY = /^[A-Z][A-Za-z0-9]*$/;
/** The families a namespace supplies itself; a request-context family is any other. */
const RESERVED_FAMILIES = [
  'ResourceType',
  'ResourceTag',
  'RequestTag',
  'SystemTag',
];
const VARIABLE_PATTERN = /\$\{([^}]*)\}/g;

export type ConditionsConfig = {
  /** The prefix of the keys the platform supplies, such as `iam`. */
  namespace: string;
  /** The variables a condition value may name, such as `iam:ActorId`. */
  variables?: readonly string[];
  /**
   * Families of keys whose values the deployment supplies in a check's
   * `context`, such as `CallerContext` for `iam:CallerContext/<key>`.
   */
  requestContextFamilies?: readonly string[];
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

const validateFamilies = (families: readonly string[]): void => {
  for (const family of families) {
    if (!FAMILY.test(family)) {
      throw new Error(`family '${family}' must match ${FAMILY.source}`);
    }
    if (RESERVED_FAMILIES.includes(family)) {
      throw new Error(`family '${family}' is reserved`);
    }
  }
};

const startsAKey = (key: string, prefix: string): boolean => {
  return key.startsWith(prefix) && key.length > prefix.length;
};

/** The keys a namespace supplies to a condition. */
const createConditionKeys = (args: {
  namespace: string;
  requestContextFamilies: readonly string[];
}) => {
  const { namespace } = args;
  const resourceTypeKey = `${namespace}:ResourceType`;
  /** Followed by a tag name, verbatim. */
  const resourceTagKeyPrefix = `${namespace}:ResourceTag/`;
  /** Followed by a tag name: the value the request writes for that tag. */
  const requestTagKeyPrefix = `${namespace}:RequestTag/`;
  /** Followed by a system tag name, read from the resource's system tags only. */
  const systemTagKeyPrefix = `${namespace}:SystemTag/`;
  /** Each followed by a key the deployment supplies in a check's context. */
  const requestContextKeyPrefixes = args.requestContextFamilies.map(
    (family) => {
      return `${namespace}:${family}/`;
    }
  );

  const resourceTagKey = (tag: string): string => {
    return `${resourceTagKeyPrefix}${tag}`;
  };

  const requestTagKey = (tag: string): string => {
    return `${requestTagKeyPrefix}${tag}`;
  };

  const systemTagKey = (tag: string): string => {
    return `${systemTagKeyPrefix}${tag}`;
  };

  /** Whether `key` belongs to a request-context family the deployment declared. */
  const isRequestContextKey = (key: string): boolean => {
    return requestContextKeyPrefixes.some((prefix) => {
      return startsAKey(key, prefix);
    });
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
    return [
      resourceTagKeyPrefix,
      requestTagKeyPrefix,
      systemTagKeyPrefix,
      ...requestContextKeyPrefixes,
    ].some((prefix) => {
      return startsAKey(key, prefix);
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
    systemTagKeyPrefix,
    requestContextKeyPrefixes,
    resourceTagKey,
    requestTagKey,
    systemTagKey,
    isRequestContextKey,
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
  /** Whether the check alone supplies `key`, so its absence decides the condition. */
  isSuppliedPerCheck: (key: string) => boolean;
}): boolean => {
  const { condition, context } = args;
  const blocks: [string, Record<string, string> | undefined][] =
    Object.entries(condition);
  // A per-check key the check does not carry fails closed under either effect.
  const namesAbsentKey = blocks.some(([, block]) => {
    return Object.keys(block ?? {}).some((key) => {
      return args.isSuppliedPerCheck(key) && !Object.hasOwn(context, key);
    });
  });
  if (namesAbsentKey) return unsuppliedKeyHolds({ effect: args.effect });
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
  const requestContextFamilies = [...(config.requestContextFamilies ?? [])];
  validateFamilies(requestContextFamilies);
  const keys = createConditionKeys({ namespace, requestContextFamilies });
  const isSuppliedPerCheck = (key: string): boolean => {
    return keys.isActionConditionKey(key) || keys.isRequestContextKey(key);
  };

  const evaluateCondition = (args: {
    condition: Condition;
    context: Record<string, string>;
    /** The statement's effect, which decides a condition on an absent key. */
    effect: Effect;
  }): boolean => {
    return evaluate({ ...args, isSuppliedPerCheck });
  };

  return {
    namespace,
    ...keys,
    ...createVariables(variables),
    evaluateCondition,
  };
};
