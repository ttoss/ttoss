/**
 * Crockford base32, lowercase. `i`, `l`, `o` and `u` are absent: the first
 * three are the characters a reader — or a model copying an id from one tool
 * call into the next — confuses with `1` and `0`, and `u` is dropped so the
 * alphabet cannot spell an accidental obscenity.
 */
export const PUBLIC_ID_ALPHABET = '0123456789abcdefghjkmnpqrstvwxyz';

/**
 * Ten characters, so fifty bits: the first expected collision is around thirty
 * million ids per prefix, far past the point where the unique index that
 * actually guarantees uniqueness would be the answer anyway.
 */
export const DEFAULT_PUBLIC_ID_LENGTH = 10;

/**
 * Digits, then upper- and lowercase letters: the alphabet of ids already
 * minted Stripe-style (`file_V1StGXR8Z5jdHi6B`), for a system adopting this
 * package without changing the ids it holds.
 */
export const BASE62_ALPHABET =
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

// A prefix is interpolated into a regular expression, so it is held to a shape
// that has no metacharacter in it rather than escaped. Inner underscores name a
// sub-type (`doc_ver`); the separator after the prefix stays unambiguous.
const PREFIX_SHAPE = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/;

export type PublicIdOptions = {
  /**
   * The type prefix, e.g. `task` in `task_x7kp2mq4vb`. Lowercase letters and
   * digits, starting with a letter; single inner underscores allowed (`doc_ver`).
   */
  prefix: string;
  /**
   * How many random characters follow the prefix.
   * @default DEFAULT_PUBLIC_ID_LENGTH
   */
  length?: number;
  /**
   * The characters the suffix is drawn from: 2 to 256, each once.
   * @default PUBLIC_ID_ALPHABET
   */
  alphabet?: string;
};

const validate = ({
  prefix,
  length = DEFAULT_PUBLIC_ID_LENGTH,
  alphabet = PUBLIC_ID_ALPHABET,
}: PublicIdOptions) => {
  if (!PREFIX_SHAPE.test(prefix)) {
    throw new TypeError(
      `@ttoss/ids: invalid public id prefix '${prefix}'; it must be lowercase letters and digits, starting with a letter, with single inner underscores.`
    );
  }

  if (!Number.isInteger(length) || length < 1) {
    throw new TypeError(
      `@ttoss/ids: invalid public id length ${length}; it must be a positive integer.`
    );
  }

  const characters = [...alphabet];

  if (
    characters.length < 2 ||
    characters.length > 256 ||
    new Set(characters).size !== characters.length
  ) {
    throw new TypeError(
      '@ttoss/ids: invalid public id alphabet; it must hold 2 to 256 distinct characters.'
    );
  }

  return { prefix, length, characters };
};

/**
 * Creates a prefixed, random public id — `task_x7kp2mq4vb`.
 *
 * Meant to be assigned by the server, never chosen by a caller, and stored
 * beside an internal primary key rather than as one: the key rows join on can
 * then change without any id the outside world holds changing.
 */
export const createPublicId = (options: PublicIdOptions): string => {
  const { prefix, length, characters } = validate(options);

  // `getRandomValues` rather than `Math.random`: a guessable id is a record
  // somebody can try for. A byte at or past the largest multiple of the
  // alphabet size is redrawn, so `% size` favours no character.
  const limit = 256 - (256 % characters.length);
  let suffix = '';

  while (suffix.length < length) {
    const bytes = globalThis.crypto.getRandomValues(
      new Uint8Array(length - suffix.length)
    );

    for (const byte of bytes) {
      if (byte < limit) {
        suffix += characters[byte % characters.length];
      }
    }
  }

  return `${prefix}_${suffix}`;
};

const escapeForClass = (character: string) => {
  return /[\\\]^-]/.test(character) ? `\\${character}` : character;
};

/**
 * A regular expression matching one prefix's ids and nothing else, for a
 * validator at the API boundary.
 */
export const publicIdPattern = (options: PublicIdOptions): RegExp => {
  const { prefix, length, characters } = validate(options);
  const characterClass = `[${characters.map(escapeForClass).join('')}]`;

  return new RegExp(`^${prefix}_${characterClass}{${length}}$`, 'u');
};

/** Whether `value` is an id with this prefix. */
export const isPublicId = ({
  value,
  ...options
}: PublicIdOptions & { value: string }): boolean => {
  return publicIdPattern(options).test(value);
};
