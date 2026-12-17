import {
  AuthProvider as AuthProviderCore,
  useAuth,
} from '@ttoss/react-auth-core';
import { signOut } from 'aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';
import * as React from 'react';

import { getAuthData } from './getAuthData';

const STALE_SESSION_ERRORS = [
  'NotAuthorizedException',
  'UserNotFoundException',
];

// A failed request, not a verdict on the session: Amplify keeps the stored
// tokens, so loading again moments later usually succeeds.
const TRANSIENT_ERRORS = [
  'NetworkError',
  'TooManyRequestsException',
  'ThrottlingException',
];

/**
 * Waits before each new attempt to load the session after a transient error.
 */
const SESSION_LOAD_RETRY_DELAYS_MS = [500, 1000, 2000];

const isTransientError = (error: unknown) => {
  return error instanceof Error && TRANSIENT_ERRORS.includes(error.name);
};

const wait = (ms: number) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

const getAuthDataRetryingTransientErrors = async () => {
  for (const delay of SESSION_LOAD_RETRY_DELAYS_MS) {
    try {
      return await getAuthData();
    } catch (error) {
      if (!isTransientError(error)) {
        throw error;
      }
      await wait(delay);
    }
  }
  return getAuthData();
};

const isStaleSessionError = (error: unknown) => {
  return error instanceof Error && STALE_SESSION_ERRORS.includes(error.name);
};

// What `getCurrentUser` throws when nobody is signed in — the normal state of
// every visitor, not a failure.
const isSignedOutError = (error: unknown) => {
  return (
    error instanceof Error && error.name === 'UserUnAuthenticatedException'
  );
};

export type AuthProviderProps = {
  children: React.ReactNode;
  /**
   * Called when loading the stored session fails. The provider still renders
   * the user as signed out, so without this the failure is invisible — pass
   * your error tracker here. Not called when nobody is signed in, nor for a
   * transient error (network, throttling) that a retry recovers from.
   */
  onError?: (error: unknown) => void;
};

export const AuthProvider = (props: AuthProviderProps) => {
  const [authListenerCount, setAuthListenerCount] = React.useState(0);

  // A ref, so an inline `onError` does not recreate `getAuthDataCallback` on
  // every render and reload the session each time.
  const onErrorRef = React.useRef(props.onError);
  React.useEffect(() => {
    onErrorRef.current = props.onError;
  }, [props.onError]);

  /**
   * Listen to auth events to update the auth data.
   * This is needed because the Auth module does not provide a way to listen to auth changes.
   * We use a counter to trigger the getAuthData callback when an auth event occurs.
   */
  React.useEffect(() => {
    const listener = () => {
      setAuthListenerCount((count) => {
        return count + 1;
      });
    };

    const stopHubListener = Hub.listen('auth', listener);

    return () => {
      stopHubListener();
    };
  }, []);

  const getAuthDataCallback = React.useCallback(async () => {
    try {
      return await getAuthDataRetryingTransientErrors();
    } catch (error) {
      if (!isSignedOutError(error)) {
        onErrorRef.current?.(error);
      }
      if (isStaleSessionError(error)) {
        // Amplify still holds tokens Cognito rejects (revoked, or missing a
        // scope `GetUser` needs). Left in place, the app reads as signed out
        // while every new sign-in fails with UserAlreadyAuthenticatedException.
        await signOut().catch(() => {});
      }
      return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authListenerCount]);

  return (
    <AuthProviderCore getAuthData={getAuthDataCallback} signOut={signOut}>
      {props.children}
    </AuthProviderCore>
  );
};

export { useAuth };
