import type {
  AccessTokenStore,
  EmailAuthUserStore,
  OneTimeTokenStore,
  RequestRateLimitStore,
} from '@ttoss/auth-core';

import type { AuthModels } from './models';
import { createAccessTokenStore } from './stores/createAccessTokenStore';
import { createEmailAuthUserStore } from './stores/createEmailAuthUserStore';
import { createOneTimeTokenStore } from './stores/createOneTimeTokenStore';
import { createRequestRateLimitStore } from './stores/createRequestRateLimitStore';

/** The durable stores returned by {@link createPostgresdbAuthStores}. */
export interface PostgresdbAuthStores {
  /** Opaque access tokens and API keys, for `createAccessTokenVerifier`. */
  accessTokenStore: AccessTokenStore;
  /** Mailed links and codes, for `createEmailAuth`. */
  oneTimeTokenStore: OneTimeTokenStore;
  /** Mail requests per address, for `createEmailAuth`'s `requestRateLimit`. */
  requestRateLimitStore: RequestRateLimitStore;
  /** The users `createEmailAuth` signs up and in. */
  userStore: EmailAuthUserStore;
}

/**
 * Creates the access-token and email-authentication stores from a
 * `@ttoss/postgresdb` `db` handle with `authModels` registered.
 *
 * @example
 * ```typescript
 * import { authModels, createPostgresdbAuthStores } from '@ttoss/auth-postgresdb';
 * import { initialize } from '@ttoss/postgresdb';
 *
 * const db = await initialize({ models: { ...authModels } });
 *
 * const { oneTimeTokenStore, requestRateLimitStore, userStore } =
 *   createPostgresdbAuthStores({ db });
 * ```
 */
export const createPostgresdbAuthStores = ({
  db,
}: {
  /** The handle returned by `initialize`, with `authModels` registered. */
  db: AuthModels;
}): PostgresdbAuthStores => {
  return {
    accessTokenStore: createAccessTokenStore({ model: db.AuthAccessToken }),
    oneTimeTokenStore: createOneTimeTokenStore({ model: db.AuthOneTimeToken }),
    requestRateLimitStore: createRequestRateLimitStore({
      model: db.AuthMailRequest,
    }),
    userStore: createEmailAuthUserStore({ model: db.AuthUser }),
  };
};
