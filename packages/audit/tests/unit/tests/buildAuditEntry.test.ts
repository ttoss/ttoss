import { createAuditor } from 'src/index';
import { createMemoryAuditSink } from 'src/testing';

const auditor = () => {
  return createAuditor({ sink: createMemoryAuditSink(), maxWaitMs: 0 });
};

test.each([
  ['action', { action: '' }],
  ['action', { action: 42 as unknown as string }],
  ['outcome', { action: 'a', outcome: 'ok' as 'success' }],
  ['occurredAt', { action: 'a', occurredAt: new Date('nope') }],
  ['occurredAt', { action: 'a', occurredAt: '2026-01-01' as unknown as Date }],
  [
    'metadata',
    { action: 'a', metadata: [] as unknown as Record<string, unknown> },
  ],
  [
    'metadata',
    { action: 'a', metadata: new Map() as unknown as Record<string, unknown> },
  ],
  ['actor', { action: 'a', actor: { type: 'user', id: '' } }],
  [
    'actor',
    { action: 'a', actor: { type: 'user' } as { type: string; id: string } },
  ],
  ['resource', { action: 'a', resource: { type: '', id: 'x' } }],
  [
    'resource',
    {
      action: 'a',
      resource: 'doc_1' as unknown as { type: string; id: string },
    },
  ],
])('rejects an invalid %s', async (field, input) => {
  await expect(auditor().record(input)).rejects.toMatchObject({
    code: 'AUDIT_INVALID_ENTRY',
    message: expect.stringContaining(field),
  });
});

test('keeps only type and id of actor and resource, and accepts null-prototype metadata', async () => {
  const metadata = Object.assign(Object.create(null), { a: 1 });
  const entry = await auditor().record({
    action: 'a',
    outcome: 'denied',
    occurredAt: new Date('2026-01-01T00:00:00.000Z'),
    actor: { type: 'user', id: 'usr_1', email: 'x' } as {
      type: string;
      id: string;
    },
    resource: { type: 'doc', id: 'doc_1' },
    metadata,
  });

  expect(entry).toMatchObject({
    outcome: 'denied',
    occurredAt: new Date('2026-01-01T00:00:00.000Z'),
    actor: { type: 'user', id: 'usr_1' },
    resource: { type: 'doc', id: 'doc_1' },
  });
  expect(entry.actor).not.toHaveProperty('email');
  expect(entry.id).toMatch(/^[0-9a-f-]{36}$/);
});
