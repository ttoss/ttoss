import { createHmac } from 'node:crypto';

import {
  generateWebhookSecret,
  signTimestampedWebhookPayload,
  signWebhookPayload,
  verifyTimestampedWebhookSignature,
  verifyWebhookSignature,
} from 'src/webhookSignature';

const payload = JSON.stringify({ event: 'user.created', id: 'user_123' });

test('it should sign and verify a payload', () => {
  const secret = generateWebhookSecret();
  const signature = signWebhookPayload({ payload, secret });

  expect(signature.startsWith('sha256=')).toBe(true);
  expect(verifyWebhookSignature({ payload, secret, signature })).toBe(true);
});

test('it should accept a signature without the sha256= prefix', () => {
  const secret = generateWebhookSecret();
  const signature = signWebhookPayload({ payload, secret }).slice(
    'sha256='.length
  );
  expect(verifyWebhookSignature({ payload, secret, signature })).toBe(true);
});

test('it should reject a signature from another secret', () => {
  const signature = signWebhookPayload({
    payload,
    secret: generateWebhookSecret(),
  });
  expect(
    verifyWebhookSignature({
      payload,
      secret: generateWebhookSecret(),
      signature,
    })
  ).toBe(false);
});

test('it should reject a tampered payload', () => {
  const secret = generateWebhookSecret();
  const signature = signWebhookPayload({ payload, secret });
  expect(
    verifyWebhookSignature({ payload: `${payload} `, secret, signature })
  ).toBe(false);
});

test('it should reject malformed signatures', () => {
  const secret = generateWebhookSecret();
  expect(
    verifyWebhookSignature({ payload, secret, signature: 'sha256=abc' })
  ).toBe(false);
});

describe('timestamped signatures', () => {
  const now = new Date('2026-12-09T12:00:00Z');
  const nowSeconds = now.getTime() / 1000;

  test('it should sign `t=<seconds>,v1=<hex>` over `<t>.<payload>`', () => {
    const secret = generateWebhookSecret();
    const signature = signTimestampedWebhookPayload({ payload, secret, now });
    const digest = signWebhookPayload({
      payload: `${nowSeconds}.${payload}`,
      secret,
    }).slice('sha256='.length);

    expect(signature).toBe(`t=${nowSeconds},v1=${digest}`);
    expect(
      verifyTimestampedWebhookSignature({ payload, secret, signature, now })
    ).toEqual({ timestamp: nowSeconds, digest });
  });

  test('it should accept a timestamp within the tolerance either way', () => {
    const secret = generateWebhookSecret();
    for (const offset of [-300, 300]) {
      const signature = signTimestampedWebhookPayload({
        payload,
        secret,
        now: new Date(now.getTime() + offset * 1000),
      });
      expect(
        verifyTimestampedWebhookSignature({ payload, secret, signature, now })
      ).not.toBeNull();
    }
  });

  test('it should reject a timestamp past the tolerance either way', () => {
    const secret = generateWebhookSecret();
    for (const offset of [-301, 301]) {
      const signature = signTimestampedWebhookPayload({
        payload,
        secret,
        now: new Date(now.getTime() + offset * 1000),
      });
      expect(
        verifyTimestampedWebhookSignature({ payload, secret, signature, now })
      ).toBeNull();
    }
  });

  test('it should take a custom tolerance, Infinity skipping the age check', () => {
    const secret = generateWebhookSecret();
    const signature = signTimestampedWebhookPayload({
      payload,
      secret,
      now: new Date(0),
    });
    expect(
      verifyTimestampedWebhookSignature({
        payload,
        secret,
        signature,
        now,
        toleranceSeconds: 60,
      })
    ).toBeNull();
    expect(
      verifyTimestampedWebhookSignature({
        payload,
        secret,
        signature,
        now,
        toleranceSeconds: Infinity,
      })
    ).not.toBeNull();
  });

  test('it should reject a tampered payload, timestamp or secret', () => {
    const secret = generateWebhookSecret();
    const signature = signTimestampedWebhookPayload({ payload, secret, now });
    const shifted = signature.replace(`t=${nowSeconds}`, `t=${nowSeconds + 1}`);

    expect(
      verifyTimestampedWebhookSignature({
        payload: `${payload} `,
        secret,
        signature,
        now,
      })
    ).toBeNull();
    expect(
      verifyTimestampedWebhookSignature({
        payload,
        secret,
        signature: shifted,
        now,
      })
    ).toBeNull();
    expect(
      verifyTimestampedWebhookSignature({
        payload,
        secret: generateWebhookSecret(),
        signature,
        now,
      })
    ).toBeNull();
  });

  test.each([
    '',
    'v1=abc',
    't=,v1=abc',
    't=abc,v1=abc',
    `t=${nowSeconds}`,
    `t=${nowSeconds},v1=`,
    `t=${nowSeconds},v1=xyz`,
    `t=${nowSeconds},v1=abc`,
  ])('it should reject the malformed signature %j', (signature) => {
    expect(
      verifyTimestampedWebhookSignature({
        payload,
        secret: generateWebhookSecret(),
        signature,
        now,
      })
    ).toBeNull();
  });

  test('it should refuse an empty secret on both sides', () => {
    expect(() => {
      return signTimestampedWebhookPayload({ payload, secret: '' });
    }).toThrow(TypeError);
    expect(
      verifyTimestampedWebhookSignature({
        payload,
        secret: '',
        signature: `t=${nowSeconds},v1=${'0'.repeat(64)}`,
        now,
      })
    ).toBeNull();
  });

  test('it should take the current time when `now` is omitted', () => {
    const secret = generateWebhookSecret();
    const signature = signTimestampedWebhookPayload({ payload, secret });
    expect(
      verifyTimestampedWebhookSignature({ payload, secret, signature })
    ).not.toBeNull();
  });
});

test('it should refuse an empty secret', () => {
  expect(() => {
    return signWebhookPayload({ payload, secret: '' });
  }).toThrow(TypeError);
  const forged = `sha256=${createHmac('sha256', '').update(payload).digest('hex')}`;
  expect(
    verifyWebhookSignature({ payload, secret: '', signature: forged })
  ).toBe(false);
});
