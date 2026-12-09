import crypto from 'node:crypto';

import { decode, encode } from './encodeDecode';
import {
  type JsonWebKeySet,
  type SigningKey,
  signWithKey,
  verifyWithJwk,
} from './signingKeys';

const HS256 = 'HS256';

const base64UrlFromBase64 = (base64: string): string => {
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const base64UrlEncode = (obj: unknown): string => {
  return base64UrlFromBase64(encode(obj));
};

const base64UrlDecode = (base64Url: string): unknown => {
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  return decode(base64);
};

const hmac = (input: string, secret: string): string => {
  const signature = crypto
    .createHmac('sha256', secret)
    .update(input)
    .digest('base64');
  return base64UrlFromBase64(signature);
};

export type JwtPayload = Record<string, unknown> & {
  /**
   * Issued at, in seconds since epoch. Added automatically by `signJwt`.
   */
  iat?: number;
  /**
   * Expiration time, in seconds since epoch. Set by `signJwt` from
   * `expiresInSeconds`; `verifyJwt` refuses a token without it.
   */
  exp?: number;
  /** Not before, in seconds since epoch. */
  nbf?: number;
  /** Audience: one value or several. */
  aud?: string | string[];
  /** Issuer. */
  iss?: string;
};

/**
 * How long a token `signJwt` mints lives: `expiresInSeconds`, or an explicit
 * `exp` in the payload. A token that never expires cannot be minted.
 */
export type JwtExpiryArgs =
  | { payload: JwtPayload; expiresInSeconds: number }
  | { payload: JwtPayload & { exp: number }; expiresInSeconds?: never };

/** The key a JWT is signed with: a shared HS256 secret, or an asymmetric key. */
export type JwtSigningKeyArgs =
  | {
      /** HS256 shared secret. Anyone who can verify can also mint. */
      secret: string;
      key?: never;
    }
  | {
      /**
       * Asymmetric private key (`EdDSA` or `ES256`). The header carries its
       * `kid`, so a verifier picks the matching public key from a JWKS.
       */
      key: SigningKey;
      secret?: never;
    };

/** What a JWT is verified against: the HS256 secret, or a public key set. */
export type JwtVerificationKeyArgs =
  | { secret: string; jwks?: never }
  | {
      /**
       * Public keys (e.g. the issuer's `jwks_uri` document). The token's
       * header `kid` selects the key, and the algorithm comes from that key —
       * a header `alg` that disagrees is rejected.
       */
      jwks: JsonWebKeySet;
      secret?: never;
    };

/**
 * Signs a JWT, with HMAC-SHA256 (HS256) given a `secret`, or with an
 * asymmetric `key` (`EdDSA` / `ES256`, `kid` in the header) whose public half
 * a third party verifies through a JWKS.
 *
 * For Amazon Cognito tokens, use `@ttoss/auth-core/amazon-cognito` instead —
 * this helper is meant for self-hosted authentication where the application
 * owns the signing key.
 */
export const signJwt = (
  args: {
    /**
     * Header `typ`. Defaults to `JWT`; OAuth access tokens use `at+jwt`
     * (RFC 9068).
     */
    typ?: string;
  } & JwtExpiryArgs &
    JwtSigningKeyArgs
): string => {
  const { payload, expiresInSeconds, typ = 'JWT' } = args;

  if (expiresInSeconds === undefined && typeof payload.exp !== 'number') {
    throw new Error('signJwt needs expiresInSeconds or a numeric payload exp.');
  }

  const iat = Math.floor(Date.now() / 1000);

  const fullPayload: JwtPayload = {
    ...payload,
    iat,
    ...(expiresInSeconds !== undefined && { exp: iat + expiresInSeconds }),
  };

  const header = base64UrlEncode(
    args.key
      ? { alg: args.key.alg, typ, kid: args.key.kid }
      : { alg: HS256, typ }
  );
  const body = base64UrlEncode(fullPayload);
  const input = `${header}.${body}`;
  const signature = args.key
    ? signWithKey({ input, key: args.key })
    : hmac(input, args.secret);

  return `${input}.${signature}`;
};

const verifyHs256 = (args: {
  input: string;
  signature: string;
  alg: unknown;
  secret: string;
}): boolean => {
  if (args.alg !== HS256) {
    return false;
  }
  const a = Buffer.from(args.signature);
  const b = Buffer.from(hmac(args.input, args.secret));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

const verifyAsymmetric = (args: {
  input: string;
  signature: string;
  header: { alg?: unknown; kid?: unknown };
  jwks: JsonWebKeySet;
}): boolean => {
  const jwk = args.jwks.keys.find((key) => {
    return key.kid === args.header.kid;
  });
  if (!jwk || jwk.alg !== args.header.alg) {
    return false;
  }
  return verifyWithJwk({
    input: args.input,
    signature: args.signature,
    jwk,
  });
};

/** The claims `verifyJwt` checks besides the signature. */
export type JwtClaimOptions = {
  /**
   * Accepted audience(s): the token's `aud` (a string or an array) must name
   * one. `null` opts out of the check explicitly.
   */
  audience: string | string[] | null;
  /** Expected `iss`. `null` opts out of the check explicitly. */
  issuer: string | null;
  /**
   * Expected header `typ` (e.g. `at+jwt`), compared case-insensitively with
   * any `application/` prefix ignored. Unchecked when omitted.
   */
  typ?: string;
  /**
   * Seconds of clock skew allowed on `exp` and `nbf`.
   * @default 0
   */
  clockToleranceSeconds?: number;
};

const normalizeTyp = (typ: string): string => {
  return typ.toLowerCase().replace(/^application\//, '');
};

const isFiniteNumber = (value: unknown): value is number => {
  return typeof value === 'number' && Number.isFinite(value);
};

const audienceMatches = (
  aud: unknown,
  audience: string | string[]
): boolean => {
  const accepted = Array.isArray(audience) ? audience : [audience];
  const presented = Array.isArray(aud) ? aud : [aud];
  return presented.some((value) => {
    return typeof value === 'string' && accepted.includes(value);
  });
};

const timeClaimsValid = (args: {
  payload: JwtPayload;
  tolerance: number;
}): boolean => {
  const { payload, tolerance } = args;
  const now = Date.now() / 1000;
  if (!isFiniteNumber(payload.exp) || payload.exp <= now - tolerance) {
    return false;
  }
  if (payload.nbf === undefined) {
    return true;
  }
  return isFiniteNumber(payload.nbf) && payload.nbf <= now + tolerance;
};

const claimsValid = (args: {
  header: { typ?: unknown };
  payload: JwtPayload;
  options: JwtClaimOptions;
}): boolean => {
  const { header, payload, options } = args;
  if (
    !timeClaimsValid({
      payload,
      tolerance: options.clockToleranceSeconds ?? 0,
    })
  ) {
    return false;
  }
  if (
    options.issuer !== null &&
    (typeof payload.iss !== 'string' || payload.iss !== options.issuer)
  ) {
    return false;
  }
  if (
    options.audience !== null &&
    !audienceMatches(payload.aud, options.audience)
  ) {
    return false;
  }
  return (
    options.typ === undefined ||
    (typeof header.typ === 'string' &&
      normalizeTyp(header.typ) === normalizeTyp(options.typ))
  );
};

/**
 * Verifies a JWT — the signature (HS256 against a `secret`, or `EdDSA` /
 * `ES256` against a `jwks`) and its claims. Each mode accepts only its own
 * algorithms, so an HS256 token never passes a JWKS check or vice versa.
 *
 * `audience` and `issuer` are required so a caller states them, or opts out
 * with `null`; a token without `exp`, or with `nbf` in the future, never
 * passes.
 *
 * Returns the payload when the token is valid, or `null` when it is
 * malformed, has an invalid signature, names an unknown `kid`, is expired or
 * not yet valid, or a checked claim differs.
 */
export const verifyJwt = (
  args: { token: string } & JwtClaimOptions & JwtVerificationKeyArgs
): JwtPayload | null => {
  const parts = args.token.split('.');
  if (parts.length !== 3) {
    return null;
  }
  const [header, body, signature] = parts;
  const input = `${header}.${body}`;

  try {
    const decodedHeader = base64UrlDecode(header) as {
      alg?: unknown;
      kid?: unknown;
      typ?: unknown;
    };

    const valid = args.jwks
      ? verifyAsymmetric({
          input,
          signature,
          header: decodedHeader,
          jwks: args.jwks,
        })
      : verifyHs256({
          input,
          signature,
          alg: decodedHeader.alg,
          secret: args.secret,
        });
    if (!valid) {
      return null;
    }

    const payload = base64UrlDecode(body) as JwtPayload;

    return claimsValid({ header: decodedHeader, payload, options: args })
      ? payload
      : null;
  } catch {
    return null;
  }
};
