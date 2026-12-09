import { AuthAccessToken } from './AuthAccessToken';
import { AuthMailRequest } from './AuthMailRequest';
import { AuthOneTimeToken } from './AuthOneTimeToken';
import { AuthUser } from './AuthUser';
import { OAuthAuthCode } from './OAuthAuthCode';
import { OAuthClient } from './OAuthClient';
import { OAuthConsent } from './OAuthConsent';
import { OAuthPendingAuthorization } from './OAuthPendingAuthorization';
import { OAuthRefreshToken } from './OAuthRefreshToken';

/**
 * The OAuth data model, ready to register alongside the application's own
 * models so `ttoss-postgresdb sync` and `erd` cover these tables like any
 * other instead of them being a side-channel schema the CLI cannot see.
 *
 * @example
 * ```typescript
 * import { oauthModels } from '@ttoss/auth-postgresdb';
 * import { initialize } from '@ttoss/postgresdb';
 *
 * export const db = await initialize({ models: { ...oauthModels, User } });
 * ```
 */
export const oauthModels = {
  OAuthAuthCode,
  OAuthClient,
  OAuthConsent,
  OAuthPendingAuthorization,
  OAuthRefreshToken,
};

/** The shape a `db` handle must have to back the OAuth stores. */
export type OAuthModels = typeof oauthModels;

/**
 * The token, mail-request and user tables `createPostgresdbAuthStores` backs
 * the remaining `@ttoss/auth-core` stores with. Register them like
 * {@link oauthModels}.
 *
 * @example
 * ```typescript
 * import { authModels, oauthModels } from '@ttoss/auth-postgresdb';
 * import { initialize } from '@ttoss/postgresdb';
 *
 * export const db = await initialize({ models: { ...oauthModels, ...authModels } });
 * ```
 */
export const authModels = {
  AuthAccessToken,
  AuthMailRequest,
  AuthOneTimeToken,
  AuthUser,
};

/** The shape a `db` handle must have to back the auth stores. */
export type AuthModels = typeof authModels;

export {
  AuthAccessToken,
  AuthMailRequest,
  AuthOneTimeToken,
  AuthUser,
  OAuthAuthCode,
  OAuthClient,
  OAuthConsent,
  OAuthPendingAuthorization,
  OAuthRefreshToken,
};
