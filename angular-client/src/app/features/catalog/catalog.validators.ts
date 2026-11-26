import { AbstractControl } from '@angular/forms';

export function priceRangeValidator(control: AbstractControl) {
  const min = control.get('minPrice')?.value as string | undefined;
  const max = control.get('maxPrice')?.value as string | undefined;
  const minMinor = min ? parsePrice(min) : null;
  const maxMinor = max ? parsePrice(max) : null;
  return minMinor !== null && maxMinor !== null && minMinor > maxMinor
    ? { priceRange: true }
    : null;
}

function parsePrice(value: string): number | null {
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ''] = value.split('.');
  const result = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(result) && result <= 100_000_000 ? result : null;
}
