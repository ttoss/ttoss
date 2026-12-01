import { render, screen, userEvent, waitFor } from '@ttoss/test-utils/react';
import * as amplifyAuth from 'aws-amplify/auth';
import { Auth, AuthProvider, type ResolveErrorMessage } from 'src/index';

const email = 'some@email.com';
const password = 'somepassword';

jest.setTimeout(20_000);

jest.mock('aws-amplify/auth', () => {
  return {
    signIn: jest.fn(),
    signInWithRedirect: jest.fn(),
    signUp: jest.fn(),
    confirmSignUp: jest.fn(),
    resendSignUpCode: jest.fn(),
    fetchAuthSession: jest
      .fn()
      .mockRejectedValue(new Error('Not authenticated')),
    fetchUserAttributes: jest
      .fn()
      .mockRejectedValue(new Error('Not authenticated')),
    getCurrentUser: jest.fn().mockRejectedValue(new Error('Not authenticated')),
    signOut: jest.fn().mockResolvedValue(undefined),
    confirmResetPassword: jest.fn(),
    resetPassword: jest.fn(),
  };
});

const makeError = (name: string, message: string) => {
  const error = new Error(message);
  error.name = name;
  return error;
};

const preSignUpRefusal = () => {
  return makeError(
    'UserLambdaValidationException',
    'PreSignUp failed with error FEDERATED_ACCOUNT_EXISTS: this email already signs in with Google.'
  );
};

const resolveErrorMessage: ResolveErrorMessage = ({ action, error }) => {
  if (
    action === 'signUp' &&
    error.message.includes('FEDERATED_ACCOUNT_EXISTS')
  ) {
    return 'This email signs in with Google.';
  }
  if (action === 'signIn' && error.name === 'NotAuthorizedException') {
    return 'Incorrect email or password. Signed up with Google? Use Google.';
  }
  return undefined;
};

const renderAuth = (props: {
  onError: jest.Mock;
  resolveErrorMessage?: ResolveErrorMessage;
}) => {
  render(
    <AuthProvider>
      <Auth {...props} />
    </AuthProvider>
  );
};

const signUp = async () => {
  const user = userEvent.setup();
  await user.click(await screen.findByText('Sign up'));
  await user.type(screen.getByLabelText('Email'), email);
  await user.type(screen.getByLabelText('Password'), password);
  await user.type(screen.getByLabelText('Confirm password'), password);
  await user.click(screen.getByRole('button', { name: /Sign up/i }));
};

const signIn = async () => {
  const user = userEvent.setup({ delay: null });
  await screen.findByLabelText('Email');
  await user.type(screen.getByLabelText('Email'), email);
  await user.type(screen.getByLabelText('Password'), password);
  await user.click(screen.getByRole('button', { name: /Sign in/i }));
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe('resolveErrorMessage', () => {
  test("shows the app's message for a sign-up refusal and does not call onError", async () => {
    const onError = jest.fn();
    jest.mocked(amplifyAuth.signUp).mockRejectedValueOnce(preSignUpRefusal());
    renderAuth({ onError, resolveErrorMessage });

    await signUp();

    await waitFor(() => {
      expect(
        screen.getByText('This email signs in with Google.')
      ).toBeInTheDocument();
    });
    expect(onError).not.toHaveBeenCalled();
  });

  test("replaces the package's sign-in message with the app's", async () => {
    const onError = jest.fn();
    jest
      .mocked(amplifyAuth.signIn)
      .mockRejectedValueOnce(
        makeError('NotAuthorizedException', 'Incorrect username or password.')
      );
    renderAuth({ onError, resolveErrorMessage });

    await signIn();

    await waitFor(() => {
      expect(
        screen.getByText(
          'Incorrect email or password. Signed up with Google? Use Google.'
        )
      ).toBeInTheDocument();
    });
    expect(
      screen.queryByText('Incorrect email or password.', { exact: true })
    ).not.toBeInTheDocument();
    expect(onError).not.toHaveBeenCalled();
  });

  test("an error the app leaves unanswered keeps the package's message and reaches onError", async () => {
    const onError = jest.fn();
    const error = makeError('InternalErrorException', 'boom');
    jest.mocked(amplifyAuth.signUp).mockRejectedValueOnce(error);
    renderAuth({ onError, resolveErrorMessage });

    await signUp();

    await waitFor(() => {
      expect(
        screen.getByText('Something went wrong. Please try again.')
      ).toBeInTheDocument();
    });
    expect(onError).toHaveBeenCalledWith(error);
  });

  test('without it, a pre sign-up refusal stays a generic error passed to onError', async () => {
    const onError = jest.fn();
    const error = preSignUpRefusal();
    jest.mocked(amplifyAuth.signUp).mockRejectedValueOnce(error);
    renderAuth({ onError });

    await signUp();

    await waitFor(() => {
      expect(
        screen.getByText('Something went wrong. Please try again.')
      ).toBeInTheDocument();
    });
    expect(onError).toHaveBeenCalledWith(error);
  });
});
