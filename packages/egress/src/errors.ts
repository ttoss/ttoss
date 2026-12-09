export type EgressBlockedReason =
  | 'invalid_url'
  | 'scheme'
  | 'non_public_address'
  | 'unresolved'
  | 'redirect'
  | 'too_many_redirects';

/** A value kept out of a refusal: a bare value reads `[REDACTED]`. */
export type EgressRedaction = string | { value: string; replacement: string };

export class EgressBlockedError extends Error {
  readonly reason: EgressBlockedReason;

  /** The host refused, unbracketed; absent when the URL does not parse. */
  readonly host: string | undefined;

  /** The URL of the hop refused. */
  readonly url: string | undefined;

  /** The address refused, when the refusal rests on one. */
  readonly address: string | undefined;

  constructor(args: {
    reason: EgressBlockedReason;
    message: string;
    host?: string;
    url?: string;
    address?: string;
  }) {
    super(args.message);
    this.name = 'EgressBlockedError';
    this.reason = args.reason;
    this.host = args.host;
    this.url = args.url;
    this.address = args.address;
  }
}

const escape = (text: string): string => {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

/**
 * Case-blind and on the percent-encoded form too: `URL` lowercases a host and
 * encodes a path.
 */
const redactText = (args: {
  text: string;
  redact: readonly EgressRedaction[];
}): string => {
  let text = args.text;
  for (const entry of args.redact) {
    const { value, replacement } =
      typeof entry === 'string'
        ? { value: entry, replacement: '[REDACTED]' }
        : entry;
    for (const form of new Set([value, encodeURIComponent(value)])) {
      if (form === '') continue;
      text = text.replace(new RegExp(escape(form), 'gi'), () => {
        return replacement;
      });
    }
  }
  return text;
};

/** The refusal with every redacted value replaced; any other error as is. */
export const redactEgressError = (args: {
  error: unknown;
  redact?: readonly EgressRedaction[];
}): unknown => {
  const { error, redact } = args;
  if (!(error instanceof EgressBlockedError) || !redact?.length) return error;
  const clean = (text: string | undefined): string | undefined => {
    return text === undefined ? undefined : redactText({ text, redact });
  };
  return new EgressBlockedError({
    reason: error.reason,
    message: redactText({ text: error.message, redact }),
    host: clean(error.host),
    url: clean(error.url),
    address: error.address,
  });
};
