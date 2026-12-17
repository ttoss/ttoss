import { isActionShape, type PermissionCatalog } from './catalog';
import type { Conditions } from './conditions';
import type { ResourceNames } from './resourceNames';
import { pathSegmentError } from './rowPattern';
import {
  CONDITION_OPERATORS,
  type Effect,
  isConditionOperator,
  isPlainObject,
  type PolicyDocument,
} from './types';

const VALID_EFFECTS: Effect[] = ['Allow', 'Deny'];
const DENIAL_KEYS = new Set(['code', 'message', 'meta']);
const META_KEY_PATTERN = /^[a-z][a-z0-9_]*$/;
/** What every denial's `meta` carries; a statement never sets them. */
const RESERVED_META_KEYS = new Set(['action', 'resource', 'denied_by']);

export type ValidationResult<T> =
  { valid: true; errors: []; document: T } | { valid: false; errors: string[] };

export type PolicyValidatorConfig = {
  names: ResourceNames;
  conditions: Conditions;
  /** A getter reads a catalog that changes at runtime, on every validation. */
  catalog: PermissionCatalog | (() => PermissionCatalog);
  /**
   * When present, a pattern naming another type is refused. A predicate reads
   * a registry that changes at runtime.
   */
  resourceTypes?: ResourceTypes;
  /** When present, a `denial.code` outside it is refused; a predicate as for `resourceTypes`. */
  denialCodes?: ResourceTypes;
};

/** The names a policy may use: a list, or a lookup into a registry. */
export type ResourceTypes = readonly string[] | ((type: string) => boolean);

const typeLookup = (
  types: ResourceTypes | undefined
): ((type: string) => boolean) | null => {
  if (types === undefined) return null;
  if (typeof types === 'function') return types;
  const known = new Set(types);
  return (type) => {
    return known.has(type);
  };
};

type Errors = string[];

const statementDenials = (doc: unknown): Array<[number, unknown]> => {
  if (!isPlainObject(doc) || !Array.isArray(doc.statement)) return [];
  return doc.statement.flatMap((stmt: unknown, index: number) => {
    return isPlainObject(stmt) && stmt.denial !== undefined
      ? [[index, stmt.denial] as [number, unknown]]
      : [];
  });
};

/** Whether a document carries a `denial`: a writer decides what every caller under it reads. */
export const carriesDenial = (doc: unknown): boolean => {
  return statementDenials(doc).length > 0;
};

const validateDenialMeta = (args: {
  meta: unknown;
  prefix: string;
  errors: Errors;
}): void => {
  if (args.meta === undefined) return;
  if (!isPlainObject(args.meta)) {
    args.errors.push(`${args.prefix}.meta: must be an object`);
    return;
  }
  for (const key of Object.keys(args.meta)) {
    if (!META_KEY_PATTERN.test(key) || RESERVED_META_KEYS.has(key)) {
      args.errors.push(
        `${args.prefix}.meta: key "${key}" must be snake_case and none of ${[...RESERVED_META_KEYS].join(', ')}`
      );
    }
  }
};

const denialCodeError = (args: {
  code: unknown;
  isDenialCode: ((code: string) => boolean) | null;
}): string | null => {
  if (typeof args.code !== 'string' || args.code === '') {
    return 'must be a non-empty string';
  }
  if (args.isDenialCode !== null && !args.isDenialCode(args.code)) {
    return `"${args.code}" is not a declared denial code`;
  }
  return null;
};

const validateDenial = (args: {
  denial: unknown;
  effect: unknown;
  isDenialCode: ((code: string) => boolean) | null;
  prefix: string;
  errors: Errors;
}): void => {
  const { denial, errors } = args;
  if (denial === undefined) return;
  const prefix = `${args.prefix}.denial`;
  if (args.effect !== 'Deny') {
    errors.push(`${prefix}: only a Deny statement carries a denial`);
  }
  if (!isPlainObject(denial)) {
    errors.push(`${prefix}: must be an object`);
    return;
  }
  for (const key of Object.keys(denial)) {
    if (!DENIAL_KEYS.has(key)) errors.push(`${prefix}: unknown key "${key}"`);
  }
  const codeError = denialCodeError({
    code: denial.code,
    isDenialCode: args.isDenialCode,
  });
  if (codeError) errors.push(`${prefix}.code: ${codeError}`);
  if (typeof denial.message !== 'string' || denial.message.trim() === '') {
    errors.push(`${prefix}.message: must be a non-empty string`);
  }
  validateDenialMeta({ meta: denial.meta, prefix, errors });
};

/** A document's statements, or why the value is not shaped as a document. */
const readStatements = (
  doc: unknown
): { ok: true; statements: unknown[] } | { ok: false; error: string } => {
  if (!isPlainObject(doc)) {
    return { ok: false, error: 'Policy document must be an object' };
  }
  if (!Array.isArray(doc.statement)) {
    return {
      ok: false,
      error: 'Policy document must have a "statement" array',
    };
  }
  const unknown = Object.keys(doc).find((key) => {
    return key !== 'statement';
  });
  if (unknown !== undefined) {
    return {
      ok: false,
      error: `Policy document has an unknown key "${unknown}"`,
    };
  }
  return { ok: true, statements: doc.statement };
};

type Context = {
  names: ResourceNames;
  conditions: Conditions;
  catalog: () => PermissionCatalog;
  isResourceType: ((type: string) => boolean) | null;
  isDenialCode: ((code: string) => boolean) | null;
};

/** Actions and resource patterns. */
const createFieldValidators = (context: Context) => {
  const { names, catalog, isResourceType } = context;

  const validateAction = (args: {
    action: unknown;
    prefix: string;
    errors: Errors;
  }): void => {
    const { action, prefix, errors } = args;
    if (!Array.isArray(action) || action.length === 0) {
      errors.push(`${prefix}.action: must be a non-empty array`);
      return;
    }
    for (const act of action) {
      if (typeof act !== 'string' || !isActionShape(act)) {
        errors.push(
          `${prefix}.action: "${act}" is invalid — must be *, module:*, or module:Operation`
        );
      } else if (!catalog().isKnownAction(act)) {
        // An unknown action never matches, so a typo would silently void a Deny.
        errors.push(`${prefix}.action: "${act}" is not a known action`);
      }
    }
  };

  const patternErrors = (args: {
    res: unknown;
    prefix: string;
    form: string;
  }): string[] => {
    const { res, prefix } = args;
    if (typeof res !== 'string' || names.patternError(res) !== null) {
      return [`${prefix}.resource: "${res}" is invalid — must be ${args.form}`];
    }
    const pathError = pathSegmentError({ names, pattern: res });
    if (pathError !== null)
      return [`${prefix}.resource: "${res}": ${pathError}`];
    if (isResourceType === null) return [];
    // An unknown type matches nothing, so a typo would silently void a Deny.
    return names
      .patternTypes(res)
      .filter((type) => {
        return !isResourceType(type);
      })
      .map((type) => {
        return `${prefix}.resource: "${res}" names type '${type}', which is not a resource type`;
      });
  };

  const validateResource = (args: {
    resource: unknown;
    effect: unknown;
    allowResourceForm: string | undefined;
    prefix: string;
    errors: Errors;
  }): void => {
    const { resource, prefix, errors } = args;
    if (resource === undefined) return;
    const form =
      args.effect === 'Allow' && args.allowResourceForm !== undefined
        ? args.allowResourceForm
        : `* or ${names.prefix}<type>/<id>[/<type>/<id>...]`;
    if (!Array.isArray(resource) || resource.length === 0) {
      errors.push(`${prefix}.resource: must be a non-empty array when present`);
      return;
    }
    for (const res of resource) {
      errors.push(...patternErrors({ res, prefix, form }));
    }
  };

  return { validateAction, validateResource };
};

/** Condition operators, keys and variables. */
const createConditionValidators = (context: Context) => {
  const { conditions, catalog } = context;

  const isValidConditionKey = (key: string): boolean => {
    if (conditions.isActionConditionKey(key)) {
      return catalog().listActionConditionKeys().includes(key);
    }
    return conditions.isPlatformConditionKey(key);
  };

  const validateConditionBlock = (args: {
    block: unknown;
    op: string;
    prefix: string;
    errors: Errors;
  }): void => {
    if (!isPlainObject(args.block)) {
      args.errors.push(
        `${args.prefix}.condition.${args.op}: must be an object`
      );
      return;
    }
    // A key nothing supplies never matches: a typo would silently void a Deny.
    for (const [key, value] of Object.entries(args.block)) {
      if (!isValidConditionKey(key)) {
        args.errors.push(
          `${args.prefix}.condition.${args.op}: key "${key}" is not a condition key — must be ${[
            conditions.resourceTypeKey,
            ...catalog().listActionConditionKeys(),
            `${conditions.resourceTagKeyPrefix}<tag>`,
            `${conditions.requestTagKeyPrefix}<tag>`,
            `${conditions.systemTagKeyPrefix}<tag>`,
            ...conditions.requestContextKeyPrefixes.map((prefix) => {
              return `${prefix}<key>`;
            }),
          ].join(', ')}`
        );
      }
      if (typeof value !== 'string') {
        args.errors.push(
          `${args.prefix}.condition.${args.op}.${key}: must be a string`
        );
        continue;
      }
      for (const variable of conditions.unknownVariables(value)) {
        args.errors.push(
          `${args.prefix}.condition.${args.op}: "${variable}" is not a policy variable`
        );
      }
    }
  };

  const validateCondition = (args: {
    condition: unknown;
    prefix: string;
    errors: Errors;
  }): void => {
    const { condition, prefix, errors } = args;
    if (condition === undefined) return;
    if (!isPlainObject(condition)) {
      errors.push(`${prefix}.condition: must be an object`);
      return;
    }
    for (const [op, block] of Object.entries(condition)) {
      if (!isConditionOperator(op)) {
        errors.push(
          `${prefix}.condition: "${op}" is not a valid operator — must be one of ${CONDITION_OPERATORS.join(', ')}`
        );
      } else {
        validateConditionBlock({ block, op, prefix, errors });
      }
    }
  };

  return { validateCondition };
};

const createCoverageValidator = (context: Context) => {
  const { conditions, catalog } = context;

  /**
   * An action key names a value only the actions declaring it supply, so a
   * statement naming one must reach no other action: there it would never
   * grant, or deny everything.
   */
  const validateActionKeyCoverage = (args: {
    stmt: Record<string, unknown>;
    prefix: string;
    errors: Errors;
  }): void => {
    const { condition, action } = args.stmt;
    if (!isPlainObject(condition) || !Array.isArray(action)) return;
    const keys = new Set(
      Object.values(condition).flatMap((block) => {
        return isPlainObject(block) ? Object.keys(block) : [];
      })
    );
    for (const key of [...keys].filter(conditions.isActionConditionKey)) {
      for (const pattern of action) {
        if (typeof pattern !== 'string') continue;
        const reached = catalog().actionsMatching(pattern);
        const supplies =
          reached !== null &&
          reached.length > 0 &&
          reached.every((reachedAction) => {
            return catalog().conditionKeysOf(reachedAction).has(key);
          });
        if (supplies) continue;
        args.errors.push(
          `${args.prefix}.condition: key "${key}" is supplied only by the actions declaring it, and action "${pattern}" reaches one that does not — name each action that declares it`
        );
      }
    }
  };

  return { validateActionKeyCoverage };
};

/** The validator of one deployment's policy documents. */
export const createPolicyValidator = (config: PolicyValidatorConfig) => {
  const { catalog } = config;
  const context: Context = {
    names: config.names,
    conditions: config.conditions,
    catalog:
      typeof catalog === 'function'
        ? catalog
        : () => {
            return catalog;
          },
    isResourceType: typeLookup(config.resourceTypes),
    isDenialCode: typeLookup(config.denialCodes),
  };
  const { validateAction, validateResource } = createFieldValidators(context);
  const { validateCondition } = createConditionValidators(context);
  const { validateActionKeyCoverage } = createCoverageValidator(context);

  const validateStatement = (args: {
    stmt: unknown;
    index: number;
    allowResourceForm: string | undefined;
    errors: Errors;
  }): void => {
    const { stmt, errors } = args;
    const prefix = `statement[${args.index}]`;
    if (!isPlainObject(stmt)) {
      errors.push(`${prefix}: must be an object`);
      return;
    }
    if (!VALID_EFFECTS.includes(stmt.effect as Effect)) {
      errors.push(
        `${prefix}.effect: must be one of ${VALID_EFFECTS.join(', ')}`
      );
    }
    validateAction({ action: stmt.action, prefix, errors });
    validateResource({
      resource: stmt.resource,
      effect: stmt.effect,
      allowResourceForm: args.allowResourceForm,
      prefix,
      errors,
    });
    validateCondition({ condition: stmt.condition, prefix, errors });
    validateActionKeyCoverage({ stmt, prefix, errors });
    validateDenial({
      denial: stmt.denial,
      effect: stmt.effect,
      isDenialCode: context.isDenialCode,
      prefix,
      errors,
    });
  };

  /**
   * Structure and meaning of a document: shapes, known actions, well-formed
   * patterns of known types, supplied condition keys, declared denials.
   * `allowResourceForm` is what a refused `Allow` resource is told to be, for
   * a policy whose `Allow` accepts less than `*`.
   */
  const validatePolicyDocument = (
    doc: unknown,
    options: { allowResourceForm?: string } = {}
  ): ValidationResult<PolicyDocument> => {
    const read = readStatements(doc);
    if (!read.ok) return { valid: false, errors: [read.error] };
    const errors: Errors = [];
    for (const [index, stmt] of read.statements.entries()) {
      validateStatement({
        stmt,
        index,
        allowResourceForm: options.allowResourceForm,
        errors,
      });
    }
    if (errors.length > 0) return { valid: false, errors };
    return { valid: true, errors: [], document: doc as PolicyDocument };
  };

  return { validatePolicyDocument };
};
