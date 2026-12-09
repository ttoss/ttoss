import type { AccessTokenStore, StoredAccessToken } from '@ttoss/auth-core';

import type { AuthAccessToken } from '../models/AuthAccessToken';

const toStored = (row: AuthAccessToken): StoredAccessToken => {
  return {
    tokenHash: row.tokenHash,
    clientId: row.clientId,
    subject: row.subject,
    scopes: row.scopes,
    expiresAt: row.expiresAt === null ? null : row.expiresAt.getTime(),
    ...(row.lastUsedAt !== null && { lastUsedAt: row.lastUsedAt.getTime() }),
    ...(row.displayPrefix !== null && { displayPrefix: row.displayPrefix }),
    ...(row.issuedAt !== null && { createdAt: row.issuedAt.getTime() }),
  };
};

const toDate = (ms: number | undefined): Date | null => {
  return ms === undefined ? null : new Date(ms);
};

/**
 * Creates an {@link AccessTokenStore} backed by the `auth_access_tokens`
 * table, keyed by token hash, with subject-wide revocation and listing.
 */
export const createAccessTokenStore = ({
  model,
}: {
  /** The `AuthAccessToken` model class, taken from the app's `db` handle. */
  model: typeof AuthAccessToken;
}): AccessTokenStore => {
  return {
    save: async (token) => {
      await model.upsert({
        tokenHash: token.tokenHash,
        clientId: token.clientId,
        subject: token.subject,
        scopes: token.scopes,
        expiresAt: token.expiresAt === null ? null : new Date(token.expiresAt),
        lastUsedAt: toDate(token.lastUsedAt),
        displayPrefix: token.displayPrefix ?? null,
        issuedAt: toDate(token.createdAt),
      });
    },

    get: async (tokenHash) => {
      const row = await model.findByPk(tokenHash);
      return row ? toStored(row) : undefined;
    },

    delete: async (tokenHash) => {
      await model.destroy({ where: { tokenHash } });
    },

    deleteBySubject: async (subject) => {
      await model.destroy({ where: { subject } });
    },

    touchLastUsed: async ({ tokenHash, lastUsedAt }) => {
      await model.update(
        { lastUsedAt: new Date(lastUsedAt) },
        { where: { tokenHash } }
      );
    },

    listBySubject: async (subject) => {
      const rows = await model.findAll({
        where: { subject },
        order: [['createdAt', 'ASC']],
      });
      return rows.map(toStored);
    },
  };
};
