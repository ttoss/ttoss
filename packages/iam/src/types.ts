export type Effect = 'Allow' | 'Deny';

/** Every operator a condition may name; a policy naming another is refused. */
export const CONDITION_OPERATORS = [
  'StringEquals',
  'StringNotEquals',
  'StringLike',
] as const;

export type ConditionOperator = (typeof CONDITION_OPERATORS)[number];

export const isConditionOperator = (op: string): op is ConditionOperator => {
  return CONDITION_OPERATORS.some((known) => {
    return known === op;
  });
};

export type Condition = {
  [operator in ConditionOperator]?: Record<string, string>;
};

/**
 * What a `Deny` statement answers when it decides a request: a declared
 * `code`, its `message`, and `meta` beside the denial's own.
 */
export type PolicyDenial = {
  code: string;
  message: string;
  meta?: Record<string, unknown>;
};

export type Statement = {
  effect: Effect;
  action: string[];
  resource?: string[];
  condition?: Condition;
  denial?: PolicyDenial;
};

export type PolicyDocument = {
  statement: Statement[];
};

/** A check's answer: the `denial` of the `Deny` statement that decided it. */
export type PolicyDecision = { allowed: boolean; denial: PolicyDenial | null };

/**
 * Who a policy belongs to, which bounds where its `Allow`s act: `top` reaches
 * every name; a node (`{ type: 'project', id }`) reaches only names under it.
 * A `Deny` applies wherever it matches.
 */
export type PolicyOwner = 'top' | { type: string; id: string };

/** A policy and its owner; `Owner` narrows the owners a platform has. */
export type OwnedPolicy<Owner extends PolicyOwner = PolicyOwner> = {
  owner: Owner;
  document: PolicyDocument;
};

/**
 * A caller's effective policies as sets that must each allow: a credential's
 * boundary (its key policies, an OAuth consent) is a set beside its owner's.
 */
export type PolicySets<Owner extends PolicyOwner = PolicyOwner> =
  OwnedPolicy<Owner>[][];

/** The documents a credential carries, all owned by `owner`. */
export const ownedBy = <Owner extends PolicyOwner>(args: {
  owner: Owner;
  documents: readonly PolicyDocument[];
}): OwnedPolicy<Owner>[] => {
  return args.documents.map((document) => {
    return { owner: args.owner, document };
  });
};

export const isPlainObject = (
  value: unknown
): value is Record<string, unknown> => {
  if (value === null || typeof value !== 'object') return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
};
