import { createHash, randomBytes } from 'node:crypto';

/** An unguessable `state` value: 32 random bytes, base64url. */
export const generateState = (): string => {
  return randomBytes(32).toString('base64url');
};

/** A PKCE pair (RFC 7636, S256). Keep the verifier until the code exchange. */
export const generatePkce = (): {
  codeVerifier: string;
  codeChallenge: string;
  codeChallengeMethod: 'S256';
} => {
  const codeVerifier = randomBytes(48).toString('base64url');
  return {
    codeVerifier,
    codeChallenge: createHash('sha256')
      .update(codeVerifier)
      .digest('base64url'),
    codeChallengeMethod: 'S256',
  };
};
