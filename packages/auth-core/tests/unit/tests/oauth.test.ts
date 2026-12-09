import crypto from 'node:crypto';

import { ExpectedError, isExpectedError } from '@ttoss/errors';
import {
  generateAuthorizationCode,
  hashAuthorizationCode,
  hashClientSecret,
  OAuthError,
  oauthErrorCodes,
  validateRedirectUri,
  verifyClientSecret,
  verifyPkceChallenge,
} from 'src/oauth';

// ---------------------------------------------------------------------------
// PKCE
// ---------------------------------------------------------------------------

describe('verifyPkceChallenge', () => {
  const makeChallenge = (verifier: string) => {
    return crypto.createHash('sha256').update(verifier).digest('base64url');
  };

  test('accepts a valid S256 challenge', () => {
    const codeVerifier = crypto.randomBytes(32).toString('base64url');
    const codeChallenge = makeChallenge(codeVerifier);
    expect(
      verifyPkceChallenge({
        codeVerifier,
        codeChallenge,
        codeChallengeMethod: 'S256',
      })
    ).toBe(true);
  });

  test('rejects a tampered verifier', () => {
    const codeVerifier = crypto.randomBytes(32).toString('base64url');
    const codeChallenge = makeChallenge(codeVerifier);
    expect(
      verifyPkceChallenge({
        codeVerifier: codeVerifier + 'x',
        codeChallenge,
        codeChallengeMethod: 'S256',
      })
    ).toBe(false);
  });

  test('rejects plain method', () => {
    const codeVerifier = 'abc';
    expect(
      verifyPkceChallenge({
        codeVerifier,
        codeChallenge: codeVerifier,
        codeChallengeMethod: 'plain',
      })
    ).toBe(false);
  });

  test('rejects unknown method', () => {
    const codeVerifier = crypto.randomBytes(32).toString('base64url');
    const codeChallenge = makeChallenge(codeVerifier);
    expect(
      verifyPkceChallenge({
        codeVerifier,
        codeChallenge,
        codeChallengeMethod: 'RS256',
      })
    ).toBe(false);
  });

  test('rejects empty verifier', () => {
    expect(
      verifyPkceChallenge({
        codeVerifier: '',
        codeChallenge: 'abc',
        codeChallengeMethod: 'S256',
      })
    ).toBe(false);
  });

  test('rejects empty challenge', () => {
    expect(
      verifyPkceChallenge({
        codeVerifier: 'abc',
        codeChallenge: '',
        codeChallengeMethod: 'S256',
      })
    ).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Authorization codes
// ---------------------------------------------------------------------------

describe('generateAuthorizationCode / hashAuthorizationCode', () => {
  test('generates a 64-char hex code with matching hash', () => {
    const { code, codeHash } = generateAuthorizationCode();
    expect(code).toHaveLength(64);
    expect(codeHash).toBe(hashAuthorizationCode({ code }));
  });

  test('raw code never equals its hash', () => {
    const { code, codeHash } = generateAuthorizationCode();
    expect(code).not.toBe(codeHash);
  });

  test('hash is deterministic', () => {
    const { code } = generateAuthorizationCode();
    expect(hashAuthorizationCode({ code })).toBe(
      hashAuthorizationCode({ code })
    );
  });

  test('different codes produce different hashes', () => {
    const a = generateAuthorizationCode();
    const b = generateAuthorizationCode();
    expect(a.codeHash).not.toBe(b.codeHash);
  });
});

// ---------------------------------------------------------------------------
// Redirect URI validation
// ---------------------------------------------------------------------------

describe('validateRedirectUri', () => {
  const allowed = [
    'https://example.com/callback',
    'https://app.example.com/oauth/callback',
  ];

  test('accepts an exact match', () => {
    expect(
      validateRedirectUri({
        redirectUri: 'https://example.com/callback',
        allowedRedirectUris: allowed,
      })
    ).toBe(true);
  });

  test('rejects a trailing slash', () => {
    expect(
      validateRedirectUri({
        redirectUri: 'https://example.com/callback/',
        allowedRedirectUris: allowed,
      })
    ).toBe(false);
  });

  test('rejects an extra query string', () => {
    expect(
      validateRedirectUri({
        redirectUri: 'https://example.com/callback?foo=bar',
        allowedRedirectUris: allowed,
      })
    ).toBe(false);
  });

  test('rejects a different host', () => {
    expect(
      validateRedirectUri({
        redirectUri: 'https://evil.com/callback',
        allowedRedirectUris: allowed,
      })
    ).toBe(false);
  });

  test('rejects a subdomain prefix attack (claude.ai.evil.com)', () => {
    expect(
      validateRedirectUri({
        redirectUri: 'https://example.com.evil.com/callback',
        allowedRedirectUris: allowed,
      })
    ).toBe(false);
  });

  test('rejects http downgrade', () => {
    expect(
      validateRedirectUri({
        redirectUri: 'http://example.com/callback',
        allowedRedirectUris: allowed,
      })
    ).toBe(false);
  });

  test('rejects a different path', () => {
    expect(
      validateRedirectUri({
        redirectUri: 'https://example.com/other',
        allowedRedirectUris: allowed,
      })
    ).toBe(false);
  });

  test('returns false for an empty allowed list', () => {
    expect(
      validateRedirectUri({
        redirectUri: 'https://example.com/callback',
        allowedRedirectUris: [],
      })
    ).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// OAuthError
// ---------------------------------------------------------------------------

describe('OAuthError', () => {
  test('stores code and message', () => {
    const err = new OAuthError({
      code: 'invalid_grant',
      description: 'Code expired',
    });
    expect(err.code).toBe('invalid_grant');
    expect(err.message).toBe('Code expired');
    expect(err.name).toBe('OAuthError');
    expect(err instanceof Error).toBe(true);
  });

  test.each(oauthErrorCodes)(
    'is an expected error for %s, kept out of error tracking',
    (code) => {
      const err = new OAuthError({ code, description: 'x' });

      expect(err).toBeInstanceOf(ExpectedError);
      expect(isExpectedError(err)).toBe(true);
      expect(err.name).toBe('OAuthError');
      expect(err.code).toBe(code);
    }
  );

  test('oauthErrorCodes covers expected values', () => {
    expect(oauthErrorCodes).toContain('invalid_request');
    expect(oauthErrorCodes).toContain('invalid_client');
    expect(oauthErrorCodes).toContain('invalid_grant');
    expect(oauthErrorCodes).toContain('unsupported_grant_type');
    expect(oauthErrorCodes).toContain('access_denied');
    expect(oauthErrorCodes).toContain('server_error');
  });
});

describe('hashClientSecret / verifyClientSecret', () => {
  const clientSecret = 'a'.repeat(64);
  const clientSecretHash = hashClientSecret({ clientSecret });

  test('hashes with SHA-256 hex, matching the reference digest', () => {
    expect(clientSecretHash).toBe(
      crypto.createHash('sha256').update(clientSecret).digest('hex')
    );
  });

  test('is deterministic', () => {
    expect(hashClientSecret({ clientSecret })).toBe(clientSecretHash);
  });

  test('accepts the matching secret', () => {
    expect(verifyClientSecret({ clientSecret, clientSecretHash })).toBe(true);
  });

  test('rejects a different secret of the same length', () => {
    expect(
      verifyClientSecret({ clientSecret: 'b'.repeat(64), clientSecretHash })
    ).toBe(false);
  });

  test('rejects an absent secret', () => {
    expect(
      verifyClientSecret({ clientSecret: undefined, clientSecretHash })
    ).toBe(false);
  });

  test('rejects an empty secret', () => {
    expect(verifyClientSecret({ clientSecret: '', clientSecretHash })).toBe(
      false
    );
  });

  test('rejects a malformed stored hash instead of throwing', () => {
    expect(
      verifyClientSecret({ clientSecret, clientSecretHash: 'not-a-hash' })
    ).toBe(false);
  });
});
