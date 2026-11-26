import { Directive, HostBinding, Input } from '@angular/core';

@Directive({ selector: '[appLowStock]', standalone: true })
export class LowStockDirective {
  @Input({ alias: 'appLowStock' }) available = 0;

  @HostBinding('class.low-stock')
  get isLowStock(): boolean {
    return this.available <= 2;
  }
}
