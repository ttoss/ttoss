import type { RequestRateLimitStore } from '@ttoss/auth-core';
import { Op } from '@ttoss/postgresdb';

import type { AuthMailRequest } from '../models/AuthMailRequest';

/**
 * Creates a {@link RequestRateLimitStore} backed by the `auth_mail_requests`
 * table. Every instance reads the same rows, so the limit holds across the
 * fleet. Rows older than the rate-limit window are never read again; delete
 * them on a schedule.
 */
export const createRequestRateLimitStore = ({
  model,
}: {
  /** The `AuthMailRequest` model class, taken from the app's `db` handle. */
  model: typeof AuthMailRequest;
}): RequestRateLimitStore => {
  return {
    recent: async ({ email, purpose, since }) => {
      const rows = await model.findAll({
        where: { email, purpose, requestedAt: { [Op.gte]: since } },
        attributes: ['requestedAt'],
      });
      return rows.map((row) => {
        return row.requestedAt;
      });
    },

    record: async ({ email, purpose, requestedAt }) => {
      await model.create({ email, purpose, requestedAt });
    },
  };
};
