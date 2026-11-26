import { Component, Input } from '@angular/core';
import type { RequestStatus } from '../../core/api/models';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span class="status-badge" [class.status-badge--active]="status === 'Active'"
      [class.status-badge--cancelled]="status === 'Cancelled'">
      {{ status === 'Active' ? 'Активна' : 'Скасована' }}
    </span>
  `,
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: RequestStatus;
}
