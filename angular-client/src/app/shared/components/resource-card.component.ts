import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Resource } from '../../core/api/models';
import { MoneyPipe } from '../pipes/money.pipe';
import { LowStockDirective } from '../directives/low-stock.directive';
import { ContentPanelComponent } from './content-panel.component';

@Component({
  selector: 'app-resource-card',
  standalone: true,
  imports: [RouterLink, MoneyPipe, LowStockDirective, ContentPanelComponent],
  template: `
    <app-content-panel [title]="resource.title">
      <div [appLowStock]="resource.available">
        <p><strong>Артикул:</strong> {{ resource.details.sku }}</p>
        <p><strong>Бренд:</strong> {{ resource.details.brand }}</p>
        <p><strong>Ціна:</strong> {{ resource.priceMinor | money }}</p>
        <p><strong>Залишок:</strong> {{ resource.available }} одиниць</p>
        <p><strong>Теги:</strong> {{ resource.tags.length ? resource.tags.join(', ') : 'Немає' }}</p>
        @if (!resource.isActive) {
          <p class="status-text">Товар архівовано</p>
        }
      </div>
      <div panel-actions>
        <a [routerLink]="['/catalog', resource.id]">Деталі</a>
        @if (resource.isActive && resource.available > 0) {
          <a [routerLink]="['/request/new', resource.id]">Оформити заявку</a>
        }
        <button type="button" [attr.aria-pressed]="selected"
          (click)="selectionToggled.emit(resource.id)">
          {{ selected ? 'Видалити з обраного' : 'Додати до обраного' }}
        </button>
      </div>
    </app-content-panel>
  `,
})
export class ResourceCardComponent {
  @Input({ required: true }) resource!: Resource;
  @Input() selected = false;
  @Output() selectionToggled = new EventEmitter<string>();
}
