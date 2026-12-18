import { randomBytes, randomUUID } from 'node:crypto';

import { sha256Hex } from './hash';
import type {
  OAuthClient,
  OnRefreshTokenArgs,
  OnRefreshTokenResult,
  RefreshTokenStore,
  StoredRefreshToken,
} from './oauthServerTypes';

/** Default refresh-token lifetime: 30 days. */
const DEFAULT_REFRESH_TOKEN_TTL = 60 * 60 * 24 * 30;

const base64Url = (buffer: Buffer): string => {
  return buffer
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

const defaultGenerateToken = (): string => {
  return base64Url(randomBytes(32));
};

const isSubset = (requested: string[], granted: string[]): boolean => {
  const grantedSet = new Set(granted);
  return requested.every((scope) => {
    return grantedSet.has(scope);
  });
};

/** Configuration for {@link createRefreshRotation}. */
export interface RefreshRotationOptions {
  /** App-provided persistence for refresh tokens. */
  store: RefreshTokenStore;
  /**
   * Refresh-token lifetime in seconds.
   * @default 2592000 (30 days)
   */
  refreshTokenTtl?: number;
  /**
   * Override the opaque-token generator. Defaults to 32 random bytes,
   * base64url-encoded. Useful for deterministic tests.
   */
  generateToken?: () => string;
  /**
   * Override the token hashing function used before persistence. Defaults to
   * SHA-256 (hex). The plaintext token is never stored.
   */
  hashToken?: (token: string) => string;
  /**
   * What a reuse revokes: every token of the `(clientId, subject)` owner, or
   * only the presented token's family (one login session), leaving the
   * owner's other sessions signed in. `'family'` needs `store.deleteByFamily`;
   * a stored token without a family falls back to the owner.
   * @default 'owner'
   */
  revokeOnReuse?: 'owner' | 'family';
  /**
   * Seconds after a token is spent during which presenting it again is
   * approved, not treated as reuse: two tabs restoring one session from a
   * shared cookie present the same token at once. The window counts from the
   * first exchange. A token stolen and replayed inside it is not caught, so
   * keep it to seconds. `0` turns it off.
   * @default 0
   */
  reuseGraceSeconds?: number;
}

/** Arguments for {@link RefreshRotation.issue}. */
export interface IssueRefreshTokenArgs {
  /** The client the token is issued to. */
  client: OAuthClient;
  /** The authenticated end-user subject identifier. */
  subject: string;
  /** The scopes granted to the token. */
  scopes: string[];
  /**
   * The family to issue into: the one `onRefreshToken` returned, when rotating.
   * Omit it to start a new family (a fresh login).
   */
  familyId?: string;
}

/** Arguments for {@link RefreshRotation.revoke}. */
export interface RevokeRefreshTokenArgs {
  /** The refresh token presented for revocation. */
  token: string;
  /** The authenticated client asking to revoke it. */
  client: OAuthClient;
}

/** The refresh-rotation helpers returned by {@link createRefreshRotation}. */
export interface RefreshRotation {
  /**
   * Mint and persist a new opaque refresh token, returning the plaintext value
   * to hand back to the client. Call this from your `issueTokens` hook so every
   * issued refresh token is tracked for rotation.
   */
  issue: (args: IssueRefreshTokenArgs) => Promise<string>;
  /**
   * A ready `onRefreshToken` implementation: validates the presented token,
   * enforces single use, expiry, and per-owner reuse detection, then approves
   * the refresh. Pass it straight to `createOAuthHandlers`.
   */
  onRefreshToken: (args: OnRefreshTokenArgs) => Promise<OnRefreshTokenResult>;
  /**
   * Revokes a refresh token for RFC 7009, removing what a reuse would
   * (`revokeOnReuse`): its session, or every token of its owner. A token
   * issued to another client, or unknown, is left alone and answers
   * `undefined`; otherwise the owner is returned, so the app can end the
   * grant's access tokens too. Call it from `onRevokeToken`.
   */
  revoke: (
    args: RevokeRefreshTokenArgs
  ) => Promise<{ clientId: string; subject: string } | undefined>;
}

/**
 * Builds a backend-agnostic refresh-token rotation engine on top of a
 * {@link RefreshTokenStore}. It implements the OAuth 2.1 rotation mechanics that
 * are easy to get wrong by hand:
 *
 * - **Single use** — a refresh token is consumed (marked rotated) the first
 *   time it is exchanged, through the store's atomic `consume`, so two
 *   concurrent refreshes with one token cannot both succeed; a new one is
 *   minted by your `issueTokens` hook.
 * - **Reuse detection** — presenting an already-consumed token signals theft or
 *   replay, so the owner's *entire* token set is revoked, forcing re-auth.
 * - **Expiry** — tokens past their TTL are rejected and swept on access.
 * - **Scope narrowing** — a refresh request may request a subset of the granted
 *   scopes; requesting a superset is rejected.
 *
 * The "owner" of a token is the `(clientId, subject)` pair, which is the unit
 * revoked on reuse. Plaintext tokens are never persisted — only their hash.
 *
 * @example
 * ```typescript
 * const refresh = createRefreshRotation({ store });
 * createOAuthHandlers({
 *   // …,
 *   issueTokens: async ({ subject, scopes, client }) => ({
 *     accessToken: signJwt({
 *       payload: { sub: subject, scope: scopes.join(' ') },
 *       secret,
 *       expiresInSeconds: 3600,
 *     }),
 *     refreshToken: await refresh.issue({ client, subject, scopes }),
 *     expiresIn: 3600,
 *   }),
 *   onRefreshToken: refresh.onRefreshToken,
 * });
 * ```
 */
const assertOptions = (options: RefreshRotationOptions): void => {
  const { reuseGraceSeconds = 0 } = options;
  if (!Number.isFinite(reuseGraceSeconds) || reuseGraceSeconds < 0) {
    throw new Error('reuseGraceSeconds must be a non-negative number.');
  }
  if (options.revokeOnReuse === 'family' && !options.store.deleteByFamily) {
    throw new Error(
      "revokeOnReuse 'family' needs a store implementing deleteByFamily."
    );
  }
};

/** How a spent token is told from a reuse, and what a reuse revokes. */
const reuseHandling = (args: {
  store: RefreshTokenStore;
  revokeOnReuse: 'owner' | 'family';
  reuseGraceSeconds: number;
}) => {
  const { store, revokeOnReuse, reuseGraceSeconds } = args;

  const withinGrace = (consumedAt: number | undefined): boolean => {
    return (
      reuseGraceSeconds > 0 &&
      consumedAt !== undefined &&
      Date.now() - consumedAt <= reuseGraceSeconds * 1000
    );
  };

  /** Reuse of a spent token signals theft or replay: revoke, then reject. */
  const revoke = async (stored: StoredRefreshToken): Promise<undefined> => {
    if (revokeOnReuse === 'family' && stored.familyId !== undefined) {
      await store.deleteByFamily?.(stored.familyId);
      return undefined;
    }
    await store.deleteByOwner({
      clientId: stored.clientId,
      subject: stored.subject,
    });
    return undefined;
  };

  /**
   * Spend the token. Only the store's atomic answer counts: a concurrent
   * refresh read it as live too, and whichever call loses the consume is a
   * replay, unless the winner spent it inside the grace window.
   */
  const spend = async (stored: StoredRefreshToken): Promise<boolean> => {
    if (stored.consumedAt !== undefined) {
      return withinGrace(stored.consumedAt);
    }
    const consumed = await store.consume({
      tokenHash: stored.tokenHash,
      at: Date.now(),
    });
    if (consumed) {
      return true;
    }
    return withinGrace((await store.get(stored.tokenHash))?.consumedAt);
  };

  return { withinGrace, revoke, spend };
};

export const createRefreshRotation = (
  options: RefreshRotationOptions
): RefreshRotation => {
  assertOptions(options);
  const {
    store,
    refreshTokenTtl = DEFAULT_REFRESH_TOKEN_TTL,
    generateToken = defaultGenerateToken,
    hashToken = sha256Hex,
    revokeOnReuse = 'owner',
    reuseGraceSeconds = 0,
  } = options;

  const issue = async (args: IssueRefreshTokenArgs): Promise<string> => {
    const token = generateToken();
    await store.save({
      tokenHash: hashToken(token),
      clientId: args.client.client_id,
      subject: args.subject,
      scopes: args.scopes,
      expiresAt: Date.now() + refreshTokenTtl * 1000,
      familyId: args.familyId ?? randomUUID(),
    });
    return token;
  };

  const { withinGrace, revoke, spend } = reuseHandling({
    store,
    revokeOnReuse,
    reuseGraceSeconds,
  });

  const onRefreshToken = async (
    args: OnRefreshTokenArgs
  ): Promise<OnRefreshTokenResult> => {
    const tokenHash = hashToken(args.refreshToken);
    const stored = await store.get(tokenHash);

    // Unknown token: reject without leaking whether it ever existed.
    if (!stored) {
      return undefined;
    }

    if (stored.consumedAt !== undefined && !withinGrace(stored.consumedAt)) {
      return revoke(stored);
    }

    if (stored.expiresAt < Date.now()) {
      await store.delete(tokenHash);
      return undefined;
    }

    // A token may only be refreshed by the client it was issued to.
    if (stored.clientId !== args.client.client_id) {
      return undefined;
    }

    // The refresh may narrow scopes, but never broaden them (RFC 6749 §6).
    let scopes = stored.scopes;
    if (args.scopes.length > 0) {
      if (!isSubset(args.scopes, stored.scopes)) {
        return undefined;
      }
      scopes = args.scopes;
    }

    if (!(await spend(stored))) {
      return revoke(stored);
    }

    return {
      subject: stored.subject,
      scopes,
      ...(stored.familyId === undefined ? {} : { familyId: stored.familyId }),
    };
  };

  const revokeToken = async (
    args: RevokeRefreshTokenArgs
  ): Promise<{ clientId: string; subject: string } | undefined> => {
    const stored = await store.get(hashToken(args.token));
    if (!stored || stored.clientId !== args.client.client_id) {
      return undefined;
    }
    await revoke(stored);
    return { clientId: stored.clientId, subject: stored.subject };
  };

  return { issue, onRefreshToken, revoke: revokeToken };
};
