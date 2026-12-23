import { MetadataError } from './error';
import { isPlainObject, isScalar, isStorableText } from './json';

export type Metadata = Record<string, unknown>;

export type MetadataLimits = {
  /** Serialized size, in UTF-8 bytes. Default 65536. */
  maxBytes?: number;
  /** Levels of nesting, the bag itself being the first. Default 16. */
  maxDepth?: number;
};

/** The children of a list or an object; `undefined` when it is neither. */
const childrenOf = (
  value: unknown
): [key: string | undefined, item: unknown][] | undefined => {
  if (Array.isArray(value)) {
    // `Array.from` visits the holes of a sparse array.
    return Array.from(value, (item) => {
      return [undefined, item];
    });
  }
  return isPlainObject(value) ? Object.entries(value) : undefined;
};

const assertJson = (args: {
  value: unknown;
  field?: string;
  depth: number;
  maxDepth: number;
}): void => {
  const { value, field, depth, maxDepth } = args;
  if (isScalar(value)) return;
  const children = childrenOf(value);
  if (!children) {
    throw new MetadataError({
      code: 'invalid_value',
      message: 'metadata holds a value that JSON cannot store',
      field,
    });
  }
  if (depth > maxDepth) {
    throw new MetadataError({
      code: 'too_deep',
      message: `metadata nests deeper than ${maxDepth} levels`,
      field,
    });
  }
  for (const [key, item] of children) {
    if (key !== undefined && !isStorableText(key)) {
      throw new MetadataError({
        code: 'invalid_value',
        message: 'metadata has a key that cannot be stored',
        field: field ?? key,
      });
    }
    assertJson({
      value: item,
      field: field ?? key,
      depth: depth + 1,
      maxDepth,
    });
  }
};

/**
 * Reads a caller-owned metadata bag off a request. It is refused rather than
 * coerced, so what is stored is exactly what was written.
 *
 * @throws {MetadataError}
 */
export const readMetadata = (
  value: unknown,
  { maxBytes = 65_536, maxDepth = 16 }: MetadataLimits = {}
): Metadata => {
  if (!isPlainObject(value)) {
    throw new MetadataError({
      code: 'not_an_object',
      message: 'metadata must be a JSON object',
    });
  }
  assertJson({ value, depth: 1, maxDepth });
  const bytes = new TextEncoder().encode(JSON.stringify(value)).length;
  if (bytes > maxBytes) {
    throw new MetadataError({
      code: 'too_large',
      message: `metadata is ${bytes} bytes; the limit is ${maxBytes}`,
    });
  }
  return value;
};
