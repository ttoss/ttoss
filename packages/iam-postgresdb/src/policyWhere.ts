/**
 * Readers for a compiled `where`. It is keyed by operator symbols, which
 * `Object.keys` does not report, so a check on string keys sees every
 * compiled clause as empty.
 */

const isPlainObject = (value: unknown): value is object => {
  if (typeof value !== 'object' || value === null) return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
};

/** Whether the clause constrains anything; `{}` is no restriction. */
export const hasPolicyConstraints = (where: unknown): boolean => {
  return isPlainObject(where)
    ? Reflect.ownKeys(where).length > 0
    : where !== undefined && where !== null;
};

const isAssociationRef = (key: string | symbol): boolean => {
  return typeof key === 'string' && key.startsWith('$') && key.endsWith('$');
};

/**
 * Whether the clause names an associated model's column (`$alias.column$`),
 * which Sequelize resolves only with `subQuery: false`.
 */
export const referencesAssociation = (where: unknown): boolean => {
  if (Array.isArray(where)) return where.some(referencesAssociation);
  if (!isPlainObject(where)) return false;
  return Reflect.ownKeys(where).some((key) => {
    return (
      isAssociationRef(key) || referencesAssociation(Reflect.get(where, key))
    );
  });
};
