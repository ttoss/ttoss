import crypto from 'node:crypto';

/** Iterations of the unversioned `salt:hash` format, verified but never written. */
const LEGACY_ITERATIONS = 1000;

/**
 * OWASP recommendation for PBKDF2-HMAC-SHA256.
 */
const DEFAULT_ITERATIONS = 600_000;

const KEY_LENGTH = 64;

const DIGEST = 'sha256';

const HASH_VERSION = 'pbkdf2-sha256';

const pbkdf2 = ({
  password,
  salt,
  iterations,
}: {
  password: string;
  salt: string;
  iterations: number;
}): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    crypto.pbkdf2(
      password,
      salt,
      iterations,
      KEY_LENGTH,
      DIGEST,
      (err, derivedKey) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(derivedKey);
      }
    );
  });
};

/**
 * SHA-256 of a UTF-8 string, hex encoded. The one digest this package stores
 * for tokens, codes and secrets.
 */
export const sha256Hex = (value: string): string => {
  return crypto.createHash('sha256').update(value).digest('hex');
};

/** SHA-256 of a UTF-8 string, base64url encoded (PKCE S256, JWK thumbprint). */
export const sha256Base64Url = (value: string): string => {
  return crypto.createHash('sha256').update(value).digest('base64url');
};

/**
 * Compares two strings without leaking their contents through timing; their
 * length is still observable. An absent `presented` never matches.
 */
export const safeEqual = ({
  expected,
  presented,
}: {
  expected: string;
  presented: string | undefined;
}): boolean => {
  if (presented === undefined) {
    return false;
  }
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(presented, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

/**
 * Hashes a password with PBKDF2-HMAC-SHA256.
 *
 * The returned string is self-describing —
 * `pbkdf2-sha256$<iterations>$<salt>$<hash>` — so the iteration count can be
 * raised without invalidating stored hashes.
 */
export const hashPassword = async ({
  password,
  iterations = DEFAULT_ITERATIONS,
}: {
  password: string;
  /** PBKDF2 iterations. Defaults to the OWASP recommendation, 600,000. */
  iterations?: number;
}): Promise<string> => {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = await pbkdf2({ password, salt, iterations });
  return `${HASH_VERSION}$${iterations}$${salt}$${derivedKey.toString('hex')}`;
};

/**
 * Compares a password against a stored hash using a constant-time comparison.
 *
 * Supports both the versioned `pbkdf2-sha256$<iterations>$<salt>$<hash>`
 * format and the legacy `salt:hash` format (1,000 iterations).
 */
export const comparePassword = async ({
  password,
  storedHash,
}: {
  password: string;
  /** The value `hashPassword` returned. */
  storedHash: string;
}): Promise<boolean> => {
  if (storedHash.startsWith(`${HASH_VERSION}$`)) {
    const [, iterationsStr, salt, hash] = storedHash.split('$');
    const iterations = Number(iterationsStr);
    if (!Number.isInteger(iterations) || iterations <= 0 || !salt || !hash) {
      return false;
    }
    const derivedKey = await pbkdf2({ password, salt, iterations });
    return safeEqual({ expected: hash, presented: derivedKey.toString('hex') });
  }

  const [salt, hash] = storedHash.split(':');
  if (!salt || !hash) {
    return false;
  }
  const derivedKey = await pbkdf2({
    password,
    salt,
    iterations: LEGACY_ITERATIONS,
  });
  return safeEqual({ expected: hash, presented: derivedKey.toString('hex') });
};

/**
 * Returns true if the stored hash uses the legacy format or fewer iterations
 * than currently recommended. Callers can re-hash the password on the user's
 * next successful login.
 */
export const needsRehash = (storedHash: string): boolean => {
  if (!storedHash.startsWith(`${HASH_VERSION}$`)) {
    return true;
  }
  const [, iterationsStr] = storedHash.split('$');
  return Number(iterationsStr) < DEFAULT_ITERATIONS;
};
