import type { AuthCodeStore } from '@ttoss/auth-core';
import { hashAuthorizationCode } from '@ttoss/auth-core';

import type { OAuthAuthCode } from '../models/OAuthAuthCode';

/**
 * Creates an {@link AuthCodeStore} backed by the `oauth_auth_codes` table,
 * storing codes by SHA-256 hash.
 *
 * The engine hands the store the plaintext code on every call and never compares
 * the returned `code` against anything — it reads only `clientId`,
 * `redirectUri`, `codeChallenge`, `scopes`, `subject`, and `expiresAt`. So the
 * adapter hashes to find the row and echoes the presented value back, and a
 * database dump yields no replayable codes.
 */
export const createAuthCodeStore = ({
  model,
}: {
  /** The `OAuthAuthCode` model class, taken from the app's `db` handle. */
  model: typeof OAuthAuthCode;
}): AuthCodeStore => {
  return {
    save: async (code) => {
      await model.upsert({
        codeHash: hashAuthorizationCode({ code: code.code }),
        clientId: code.clientId,
        redirectUri: code.redirectUri,
        codeChallenge: code.codeChallenge,
        scopes: code.scopes,
        subject: code.subject,
        expiresAt: new Date(code.expiresAt),
      });
    },

    /**
     * One `DELETE … RETURNING`: Postgres hands the row to the one statement
     * that removed it, so of concurrent exchanges with one code only one gets
     * it. `destroy` reports only a count, hence the raw query.
     */
    consume: async (code) => {
      const { sequelize } = model;
      const field = model.getAttributes().codeHash.field;
      if (!sequelize || !field) {
        throw new Error(
          'OAuthAuthCode is not registered on a Sequelize instance'
        );
      }
      const queryInterface = sequelize.getQueryInterface();
      const table = queryInterface.quoteIdentifier(model.tableName);
      const column = queryInterface.quoteIdentifier(field);
      const [row] = await sequelize.query(
        `DELETE FROM ${table} WHERE ${column} = :codeHash RETURNING *`,
        {
          model,
          mapToModel: true,
          replacements: { codeHash: hashAuthorizationCode({ code }) },
        }
      );

      if (!row) {
        return undefined;
      }

      return {
        code,
        clientId: row.clientId,
        redirectUri: row.redirectUri,
        codeChallenge: row.codeChallenge,
        scopes: row.scopes,
        subject: row.subject,
        expiresAt: row.expiresAt.getTime(),
      };
    },
  };
};
