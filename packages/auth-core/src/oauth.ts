import crypto from 'node:crypto';

import { ExpectedError } from '@ttoss/errors';

import { safeEqual, sha256Base64Url, sha256Hex } from './hash';

// ---------------------------------------------------------------------------
// PKCE (RFC 7636) — S256 only; `plain` is rejected
// ---------------------------------------------------------------------------

/**
 * Verifies a PKCE code challenge against a code verifier.
 *
 * Only the `S256` method is accepted. Passing `plain` or any other method
 * always returns `false`.
 */
export const verifyPkceChallenge = (args: {
  /** The original `code_verifier` string from the client. */
  codeVerifier: string;
  /** The `code_challenge` value the client sent in the authorization request. */
  codeChallenge: string;
  /** The `code_challenge_method` advertised by the client. Must be `S256`. */
  codeChallengeMethod: string;
}): boolean => {
  if (args.codeChallengeMethod !== 'S256') {
    return false;
  }
  if (!args.codeVerifier || !args.codeChallenge) {
    return false;
  }
  return sha256Base64Url(args.codeVerifier) === args.codeChallenge;
};

// ---------------------------------------------------------------------------
// Authorization codes — stateless crypto; storage is app-side
// ---------------------------------------------------------------------------

export type GeneratedAuthorizationCode = {
  /** Raw code to embed in the redirect. Show once; never persist. */
  code: string;
  /** SHA-256 hex of `code`. Persist this alongside bound metadata. */
  codeHash: string;
};

/**
 * Hashes a raw authorization code with SHA-256 (hex output).
 * Use this at consumption time to look up the stored record by hash.
 */
export const hashAuthorizationCode = (args: { code: string }): string => {
  return sha256Hex(args.code);
};

/**
 * Generates a cryptographically random authorization code.
 *
 * Returns the raw code (for the redirect) and its SHA-256 hash (to persist).
 * Mirrors the `generateOneTimeToken` / `generateApiToken` pattern.
 */
export const generateAuthorizationCode = (): GeneratedAuthorizationCode => {
  const code = crypto.randomBytes(32).toString('hex');
  return { code, codeHash: hashAuthorizationCode({ code }) };
};

// ---------------------------------------------------------------------------
// Client secrets (RFC 6749 §2.3.1) — hashed at rest, compared by hash
// ---------------------------------------------------------------------------

/**
 * Hashes a `client_secret` with SHA-256 (hex output).
 *
 * Plain SHA-256 is the right primitive here, not `hashPassword`'s PBKDF2: a
 * secret issued by `handleRegister` is 32 random bytes, so there is no
 * low-entropy guess space for a key-derivation function to slow down.
 */
export const hashClientSecret = (args: { clientSecret: string }): string => {
  return sha256Hex(args.clientSecret);
};

/**
 * Verifies a presented `client_secret` against a stored SHA-256 hash in
 * constant time.
 *
 * Returns `false` for an absent or empty presented secret, so a confidential
 * client can never authenticate by omitting the credential.
 */
export const verifyClientSecret = (args: {
  /** The secret presented at the token endpoint. */
  clientSecret: string | undefined;
  /** The stored SHA-256 hex hash to compare against. */
  clientSecretHash: string;
}): boolean => {
  if (!args.clientSecret) {
    return false;
  }
  return safeEqual({
    expected: args.clientSecretHash,
    presented: hashClientSecret({ clientSecret: args.clientSecret }),
  });
};

// ---------------------------------------------------------------------------
// Redirect URI validation (RFC 6749 §4.1.2.1) — exact match, no wildcards
// ---------------------------------------------------------------------------

/**
 * Returns `true` only if `redirectUri` exactly matches one of
 * `allowedRedirectUris`.
 *
 * Intentionally uses strict string equality: no trailing-slash
 * normalization, no query-string stripping, no host suffix checks.
 * This function is pure (no `node:crypto`) so it can be bundled for
 * browser-side consent pages.
 */
export const validateRedirectUri = (args: {
  /** The `redirect_uri` from the authorization request. */
  redirectUri: string;
  /** Exact URIs registered for the client. */
  allowedRedirectUris: readonly string[];
}): boolean => {
  return args.allowedRedirectUris.includes(args.redirectUri);
};

// ---------------------------------------------------------------------------
// RFC 6749 error vocabulary
// ---------------------------------------------------------------------------

export const oauthErrorCodes = [
  'invalid_request',
  'invalid_client',
  'invalid_grant',
  'unsupported_grant_type',
  'access_denied',
  'server_error',
] as const;

export type OAuthErrorCode = (typeof oauthErrorCodes)[number];

/**
 * Structured OAuth 2.x error with an RFC 6749 error code.
 *
 * Expected (`@ttoss/errors`): it is a protocol response the server chose to
 * send, so it is kept out of error tracking. That holds for `server_error`
 * too — the fault behind it is the error you caught and should report there,
 * before answering with this.
 */
export class OAuthError extends ExpectedError<OAuthErrorCode> {
  override name = 'OAuthError';

  constructor(args: {
    /** RFC 6749 `error` value, exposed as `code`. */
    code: OAuthErrorCode;
    /** Human-readable `error_description`. */
    description: string;
  }) {
    super(args.description, { code: args.code });
  }
}
