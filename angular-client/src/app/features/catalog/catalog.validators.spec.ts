import { FormControl, FormGroup } from '@angular/forms';
import { priceRangeValidator } from './catalog.validators';

describe('catalog price range validation', () => {
  it('accepts equal inclusive bounds and rejects a minimum above the maximum', () => {
    const range = new FormGroup({
      minPrice: new FormControl('10.00', { nonNullable: true }),
      maxPrice: new FormControl('10.00', { nonNullable: true }),
    }, { validators: [priceRangeValidator] });

    expect(range.valid).toBe(true);
    range.controls.minPrice.setValue('10.01');
    expect(range.hasError('priceRange')).toBe(true);
  });
});
