import { describe, expect, it } from 'vitest';
import { buildIntentFingerprint, updateIntentKey } from './request-intent';

describe('request idempotency intent', () => {
  it('keeps the existing key when the normalized request intent is unchanged', () => {
    const intent = {
      resourceId: 'res-01',
      quantity: 1,
      customerCode: ' DEMO-001 ',
    };
    const fingerprint = buildIntentFingerprint(intent);

    const result = updateIntentKey(fingerprint, 'existing-key', {
      ...intent,
      customerCode: 'DEMO-001',
    });

    expect(result.fingerprint).toBe(fingerprint);
    expect(result.key).toBe('existing-key');
  });

  it('creates a new key when the quantity changes', () => {
    const intent = {
      resourceId: 'res-01',
      quantity: 1,
      customerCode: 'DEMO-001',
    };
    const fingerprint = buildIntentFingerprint(intent);

    const result = updateIntentKey(fingerprint, 'existing-key', {
      ...intent,
      quantity: 2,
    });

    expect(result.fingerprint).not.toBe(fingerprint);
    expect(result.key).not.toBe('existing-key');
  });
});
