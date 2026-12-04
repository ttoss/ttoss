// One tokenizer for every glob: resource-name segments read one encoded
// character (`a`, `%3F`, `%C3%A9`) as one unit; actions and condition values
// read characters, with `*` crossing anything.

export const STAR = Symbol('star');
export const ONE = Symbol('one');
export type Unit = string | typeof STAR | typeof ONE;

const byteAt = (text: string, i: number): number | null => {
  const hex = text.slice(i + 1, i + 3);
  if (text[i] !== '%' || !/^[0-9A-F]{2}$/.test(hex)) return null;
  return Number.parseInt(hex, 16);
};

/** UTF-8 bytes a lead byte announces; 1 for one that leads nothing. */
const sequenceLength = (lead: number): number => {
  if (lead >= 0xc0 && lead < 0xe0) return 2;
  if (lead >= 0xe0 && lead < 0xf0) return 3;
  if (lead >= 0xf0 && lead < 0xf8) return 4;
  return 1;
};

/**
 * The escapes of one character from `i`: a lead byte and its continuations,
 * else the one `%XX`, a unit no canonical name holds.
 */
const escapedUnitLength = (text: string, i: number): number => {
  const length = sequenceLength(byteAt(text, i) ?? 0);
  for (let k = 1; k < length; k += 1) {
    const byte = byteAt(text, i + 3 * k);
    if (byte === null || byte < 0x80 || byte >= 0xc0) return 3;
  }
  return 3 * length;
};

export const units = (args: {
  text: string;
  glob: boolean;
  percent: boolean;
}) => {
  const out: Unit[] = [];
  const { text } = args;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (args.glob && char === '*') out.push(STAR);
    else if (args.glob && char === '?') out.push(ONE);
    else if (args.percent && char === '%') {
      const length = escapedUnitLength(text, i);
      out.push(text.slice(i, i + length));
      i += length - 1;
    } else out.push(char);
  }
  return out;
};

type Walk = (i: number, j: number) => boolean;

export const memoizedWalk = (
  step: (walk: Walk, i: number, j: number) => boolean
) => {
  const memo = new Map<string, boolean>();
  const walk: Walk = (i, j) => {
    const key = `${i},${j}`;
    const known = memo.get(key);
    if (known !== undefined) return known;
    const result = step(walk, i, j);
    memo.set(key, result);
    return result;
  };
  return walk(0, 0);
};

export const unitsMatch = (pattern: Unit[], value: Unit[]): boolean => {
  return memoizedWalk((walk, i, j) => {
    if (i === pattern.length) return j === value.length;
    if (pattern[i] === STAR) {
      return walk(i + 1, j) || (j < value.length && walk(i, j + 1));
    }
    if (j === value.length) return false;
    return (
      (pattern[i] === ONE || pattern[i] === value[j]) && walk(i + 1, j + 1)
    );
  });
};

/** Sound: `true` is never wrong; an exotic pair may answer `false`. */
export const unitsCover = (outer: Unit[], inner: Unit[]): boolean => {
  return memoizedWalk((walk, i, j) => {
    if (i === outer.length) return j === inner.length;
    if (outer[i] === STAR) {
      return walk(i + 1, j) || (j < inner.length && walk(i, j + 1));
    }
    if (j === inner.length || inner[j] === STAR) return false;
    if (outer[i] === ONE) return walk(i + 1, j + 1);
    return inner[j] === outer[i] && walk(i + 1, j + 1);
  });
};

/** A `*` on either side matches empty or swallows the other side's next unit. */
const starOverlap = (args: {
  a: Unit[];
  b: Unit[];
  walk: Walk;
  i: number;
  j: number;
}): boolean | undefined => {
  const { a, b, walk, i, j } = args;
  if (a[i] === STAR) return walk(i + 1, j) || (j < b.length && walk(i, j + 1));
  if (b[j] === STAR) return walk(i, j + 1) || (i < a.length && walk(i + 1, j));
  return undefined;
};

export const unitsOverlap = (a: Unit[], b: Unit[]): boolean => {
  return memoizedWalk((walk, i, j) => {
    const starred = starOverlap({ a, b, walk, i, j });
    if (starred !== undefined) return starred;
    if (i === a.length || j === b.length) {
      return i === a.length && j === b.length;
    }
    const same = a[i] === ONE || b[j] === ONE || a[i] === b[j];
    return same && walk(i + 1, j + 1);
  });
};

const chars = (text: string, glob: boolean): Unit[] => {
  return units({ text, glob, percent: false });
};

/** True when every value `inner` matches, `outer` matches. Sound, like `unitsCover`. */
export const globCovers = (args: { outer: string; inner: string }): boolean => {
  return unitsCover(chars(args.outer, true), chars(args.inner, true));
};

/** True when some value matches both globs. */
export const globOverlaps = (args: { a: string; b: string }): boolean => {
  return unitsOverlap(chars(args.a, true), chars(args.b, true));
};

/** An action or condition-value glob: `*` any run, `?` one character. */
export const matchGlob = (args: {
  pattern: string;
  value: string;
}): boolean => {
  return unitsMatch(
    units({ text: args.pattern, glob: true, percent: false }),
    units({ text: args.value, glob: false, percent: false })
  );
};
