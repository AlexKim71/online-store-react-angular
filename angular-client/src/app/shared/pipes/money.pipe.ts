import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'money', standalone: true, pure: true })
export class MoneyPipe implements PipeTransform {
  transform(priceMinor: number): string {
    return `${(priceMinor / 100).toFixed(2)} грн`;
  }
}
