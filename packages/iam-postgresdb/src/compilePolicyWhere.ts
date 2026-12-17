import type { Iam, ListedRows, PolicySets } from '@ttoss/iam';
import type { WhereOptions } from 'sequelize';

import { type RowColumns, toSequelizeWhere } from './toSequelizeWhere';

export type CompiledPolicyWhere = {
  /** Merge into the list query; `FALSE` when nothing is allowed. */
  where: WhereOptions;
  /** `false` when no row can pass, so the query can be skipped. */
  hasAccess: boolean;
};

/**
 * The `where` of the rows of `list` the policy sets allow `action` on: a row
 * passes exactly when `iam.decideOnChain` allows it.
 */
export const compilePolicyWhere = (args: {
  iam: Pick<Iam, 'compileRowFilter'>;
  policies: PolicySets;
  action: string;
  list: ListedRows;
  columns: RowColumns;
  /** The list request's context, such as its request-context keys. */
  context?: Record<string, string>;
}): CompiledPolicyWhere => {
  const filter = args.iam.compileRowFilter({
    policies: args.policies,
    action: args.action,
    list: args.list,
    context: args.context,
  });
  return {
    where: toSequelizeWhere({ filter, columns: args.columns }),
    hasAccess: filter.kind !== 'none',
  };
};
