/**
 * A token or revocation endpoint refused the request, or answered something
 * that is not a token. `status` tells a refused grant (4xx) from an endpoint
 * that is down (5xx); `error` and `description` are the RFC 6749 fields.
 */
export class OAuthTokenError extends Error {
  readonly status: number;

  readonly error: string | null;

  readonly description: string | null;

  constructor(args: {
    status: number;
    error: string | null;
    description: string | null;
    detail?: string;
  }) {
    super(
      `OAuth token request failed: ${args.status}${args.error ? ` ${args.error}` : ''}${
        args.description ? `: ${args.description}` : ''
      }${args.detail ? ` (${args.detail})` : ''}`
    );
    this.name = 'OAuthTokenError';
    this.status = args.status;
    this.error = args.error;
    this.description = args.description;
  }
}
