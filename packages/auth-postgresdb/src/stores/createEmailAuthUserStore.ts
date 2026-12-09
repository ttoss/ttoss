import type { EmailAuthUser, EmailAuthUserStore } from '@ttoss/auth-core';

import type { AuthUser } from '../models/AuthUser';

const toUser = (row: AuthUser): EmailAuthUser => {
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.passwordHash,
    emailVerified: row.emailVerified,
  };
};

/**
 * Creates an {@link EmailAuthUserStore} backed by the `auth_users` table,
 * which keeps `email` unique, so two concurrent sign-ups of one address
 * create one user.
 */
export const createEmailAuthUserStore = ({
  model,
}: {
  /** The `AuthUser` model class, taken from the app's `db` handle. */
  model: typeof AuthUser;
}): EmailAuthUserStore => {
  return {
    findByEmail: async (email) => {
      const row = await model.findOne({ where: { email } });
      return row ? toUser(row) : null;
    },

    create: async ({ email, passwordHash, emailVerified }) => {
      const row = await model.create({ email, passwordHash, emailVerified });
      return toUser(row);
    },

    update: async ({ id, passwordHash, emailVerified }) => {
      const row = await model.findByPk(id, { rejectOnEmpty: true });
      await row.update({
        ...(passwordHash !== undefined && { passwordHash }),
        ...(emailVerified !== undefined && { emailVerified }),
      });
      return toUser(row);
    },
  };
};
