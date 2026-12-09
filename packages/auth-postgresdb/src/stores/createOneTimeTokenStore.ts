import type { OneTimeTokenStore, StoredOneTimeToken } from '@ttoss/auth-core';

import type { AuthOneTimeToken } from '../models/AuthOneTimeToken';

const toStored = (row: AuthOneTimeToken): StoredOneTimeToken => {
  return {
    tokenHash: row.tokenHash,
    email: row.email,
    userId: row.userId,
    purpose: row.purpose,
    expires: row.expires,
    attempts: row.attempts,
  };
};

/**
 * Creates a {@link OneTimeTokenStore} backed by the `auth_one_time_tokens`
 * table, keyed by `(tokenHash, purpose)`. `delete` reports the deleted row
 * count and `incrementAttempts` is one `UPDATE … SET attempts = attempts + 1`,
 * so a token is single-use and a guess is counted under concurrency.
 */
export const createOneTimeTokenStore = ({
  model,
}: {
  /** The `AuthOneTimeToken` model class, taken from the app's `db` handle. */
  model: typeof AuthOneTimeToken;
}): OneTimeTokenStore => {
  return {
    save: async (token) => {
      await model.upsert({
        tokenHash: token.tokenHash,
        purpose: token.purpose,
        email: token.email,
        userId: token.userId,
        expires: token.expires,
        attempts: token.attempts ?? 0,
      });
    },

    find: async ({ tokenHash, purpose }) => {
      const row = await model.findOne({ where: { tokenHash, purpose } });
      return row ? toStored(row) : null;
    },

    findByEmail: async ({ email, purpose }) => {
      const row = await model.findOne({
        where: { email, purpose },
        order: [['expires', 'DESC']],
      });
      return row ? toStored(row) : null;
    },

    delete: async ({ tokenHash, purpose }) => {
      const deleted = await model.destroy({ where: { tokenHash, purpose } });
      return deleted > 0;
    },

    deleteFor: async ({ email, purpose }) => {
      await model.destroy({ where: { email, purpose } });
    },

    incrementAttempts: async ({ tokenHash, purpose }) => {
      await model.increment('attempts', { where: { tokenHash, purpose } });
    },
  };
};
