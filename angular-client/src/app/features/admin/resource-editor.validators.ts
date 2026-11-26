import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function trimmedLengthValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = typeof control.value === 'string' ? control.value.trim() : '';
    return value.length < min || value.length > max ? { trimmedLength: { min, max } } : null;
  };
}

export function integerValidator(control: AbstractControl): ValidationErrors | null {
  return Number.isInteger(Number(control.value)) ? null : { integer: true };
}

export function tagsValidator(control: AbstractControl): ValidationErrors | null {
  const tags = control.value as string[];
  if (!Array.isArray(tags) || tags.length === 0) return null;
  if (tags.length > 5) return { maxTags: true };
  const cleaned = tags.map((tag) => tag.trim());
  if (cleaned.some((tag) => tag.length === 0 || tag.length > 24)) return { invalidTag: true };
  if (new Set(cleaned.map((tag) => tag.toLocaleLowerCase())).size !== cleaned.length) {
    return { duplicateTags: true };
  }
  return null;
}
