import crypto from 'node:crypto';

/**
 * HMAC-SHA256 webhook payload signing, following the common
 * `sha256=<hex>` signature header convention (e.g., GitHub's
 * `X-Hub-Signature-256`).
 *
 * The sender signs the serialized payload with a per-endpoint secret and
 * sends the signature in a header; the receiver recomputes it and compares
 * in constant time.
 */

const SIGNATURE_PREFIX = 'sha256=';

/** Every signature is made here, so none is ever made with an empty key. */
const hmacHex = (args: { secret: string; value: string }): string => {
  if (!args.secret) {
    throw new TypeError('A webhook secret must not be empty.');
  }
  return crypto
    .createHmac('sha256', args.secret)
    .update(args.value)
    .digest('hex');
};

/**
 * Generates a random secret for a webhook endpoint, hex encoded.
 */
export const generateWebhookSecret = (): string => {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Signs a serialized payload, returning a `sha256=<hex>` signature to send
 * in a header alongside the request.
 */
export const signWebhookPayload = (args: {
  payload: string;
  secret: string;
}): string => {
  return `${SIGNATURE_PREFIX}${hmacHex({ secret: args.secret, value: args.payload })}`;
};

/**
 * Constant-time verification of a received webhook signature. Accepts the
 * signature with or without the `sha256=` prefix.
 */
export const verifyWebhookSignature = (args: {
  payload: string;
  secret: string;
  signature: string;
}): boolean => {
  if (!args.secret) {
    return false;
  }
  const expected = signWebhookPayload({
    payload: args.payload,
    secret: args.secret,
  });
  const received = args.signature.startsWith(SIGNATURE_PREFIX)
    ? args.signature
    : `${SIGNATURE_PREFIX}${args.signature}`;
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(a, b);
};

/**
 * How far a timestamped signature's `t` may sit from the receiver's clock,
 * either way: wide enough for clock skew, short enough to bound a replay.
 */
export const DEFAULT_SIGNATURE_TOLERANCE_SECONDS = 300;

const TIMESTAMPED_SIGNATURE = /^t=(\d+),v1=([0-9a-f]+)$/;

/**
 * Signs a serialized payload as `t=<unix seconds>,v1=<hex>`, an HMAC-SHA256
 * of `<t>.<payload>`. The timestamp is inside the signed value, so a captured
 * request goes stale on its own. Sign each delivery attempt afresh: a retry
 * reusing an earlier timestamp ages past the receiver's tolerance.
 */
export const signTimestampedWebhookPayload = (args: {
  payload: string;
  secret: string;
  now?: Date;
}): string => {
  const timestamp = Math.floor((args.now ?? new Date()).getTime() / 1000);
  const digest = hmacHex({
    secret: args.secret,
    value: `${timestamp}.${args.payload}`,
  });
  return `t=${timestamp},v1=${digest}`;
};

/**
 * Verifies a {@link signTimestampedWebhookPayload} signature over the payload
 * **as received** (the raw body, never a re-serialized parse). Answers the
 * signed timestamp and digest, which name one delivery (e.g. as an idempotency
 * key), or `null` when the signature does not match or `t` is more than
 * `toleranceSeconds` from `now`. `Infinity` skips the age check.
 */
export const verifyTimestampedWebhookSignature = (args: {
  payload: string;
  secret: string;
  signature: string;
  now?: Date;
  toleranceSeconds?: number;
}): { timestamp: number; digest: string } | null => {
  const [, rawTimestamp, digest] =
    TIMESTAMPED_SIGNATURE.exec(args.signature) ?? [];
  if (!args.secret || !rawTimestamp || !digest) {
    return null;
  }
  const timestamp = Number(rawTimestamp);
  const nowSeconds = Math.floor((args.now ?? new Date()).getTime() / 1000);
  const tolerance =
    args.toleranceSeconds ?? DEFAULT_SIGNATURE_TOLERANCE_SECONDS;
  if (Math.abs(nowSeconds - timestamp) > tolerance) {
    return null;
  }
  const expected = Buffer.from(
    hmacHex({ secret: args.secret, value: `${rawTimestamp}.${args.payload}` })
  );
  const received = Buffer.from(digest);
  if (
    expected.length !== received.length ||
    !crypto.timingSafeEqual(expected, received)
  ) {
    return null;
  }
  return { timestamp, digest };
};
