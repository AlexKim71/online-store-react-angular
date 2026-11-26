import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { tagsValidator, trimmedLengthValidator } from './resource-editor.validators';

describe('resource editor validators', () => {
  it('checks trimmed SKU boundaries rather than raw surrounding whitespace', () => {
    const sku = new FormControl('  ABC  ', { nonNullable: true, validators: [trimmedLengthValidator(3, 30)] });
    expect(sku.valid).toBe(true);

    sku.setValue('AB');
    expect(sku.errors).toEqual({ trimmedLength: { min: 3, max: 30 } });

    sku.setValue('A'.repeat(31));
    expect(sku.invalid).toBe(true);
  });

  it('allows no tags but rejects empty controls, case-insensitive duplicates, and more than five', () => {
    const tags = new FormArray<FormControl<string>>([], { validators: [tagsValidator] });
    expect(tags.valid).toBe(true);

    tags.push(new FormControl('', { nonNullable: true }));
    expect(tags.hasError('invalidTag')).toBe(true);

    tags.clear();
    tags.push(new FormControl('React', { nonNullable: true }));
    tags.push(new FormControl(' react ', { nonNullable: true }));
    expect(tags.hasError('duplicateTags')).toBe(true);

    tags.clear();
    for (let index = 0; index < 6; index += 1) {
      tags.push(new FormControl(`tag-${index}`, { nonNullable: true }));
    }
    expect(tags.hasError('maxTags')).toBe(true);
  });
});
