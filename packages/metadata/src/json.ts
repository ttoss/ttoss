export type Scalar = string | number | boolean | null;

export const isPlainObject = (
  value: unknown
): value is Record<string, unknown> => {
  if (value === null || typeof value !== 'object') return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
};

/**
 * Whether PostgreSQL can store the text in `jsonb`: it refuses NUL and
 * unpaired surrogates, which JSON itself allows.
 */
export const isStorableText = (value: string): boolean => {
  return !value.includes('\0') && !/[\uD800-\uDFFF]/u.test(value);
};

/** A JSON scalar that is stored and compared as it was written. */
export const isScalar = (value: unknown): value is Scalar => {
  if (typeof value === 'string') return isStorableText(value);
  if (typeof value === 'number') return Number.isFinite(value);
  return value === null || typeof value === 'boolean';
};
