export interface RequestIntent {
  resourceId: string | null;
  quantity: unknown;
  customerCode: unknown;
}

export function buildIntentFingerprint(values: RequestIntent): string {
  return JSON.stringify({
    resourceId: values.resourceId ?? '',
    quantity: Number(values.quantity),
    customerCode: String(values.customerCode ?? '').trim(),
  });
}

export function updateIntentKey(
  currentFingerprint: string,
  currentKey: string,
  nextIntent: RequestIntent,
): { fingerprint: string; key: string } {
  const fingerprint = buildIntentFingerprint(nextIntent);
  return fingerprint === currentFingerprint
    ? { fingerprint, key: currentKey }
    : { fingerprint, key: crypto.randomUUID() };
}
