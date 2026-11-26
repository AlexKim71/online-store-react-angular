import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Resource } from '../../core/api/models';
import { SelectionService } from '../../core/state/selection.service';
import type { ResourceResolution } from '../../core/routing/resolvers';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

@Component({
  standalone: true,
  imports: [RouterLink, MoneyPipe],
  template: `
    @if (loading()) {
      <p role="status">Оновлення товару…</p>
    } @else if (error(); as loadError) {
      <section class="error-panel" role="alert">
        <h1>Не вдалося завантажити товар</h1>
        <p>{{ loadError.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (resource(); as item) {
      <article class="panel">
        <h1>{{ item.title }}</h1>
        <p>{{ item.description || 'Опис відсутній.' }}</p>
        <dl class="resource-details">
          <dt>Артикул</dt><dd>{{ item.details.sku }}</dd>
          <dt>Бренд</dt><dd>{{ item.details.brand }}</dd>
          <dt>Ціна</dt><dd>{{ item.priceMinor | money }}</dd>
          <dt>Доступно</dt><dd>{{ item.available }} одиниць</dd>
          <dt>Статус</dt><dd>{{ item.isActive ? 'Активний' : 'Архівований' }}</dd>
          <dt>Теги</dt><dd>{{ item.tags.length ? item.tags.join(', ') : 'Немає' }}</dd>
          <dt>Версія</dt><dd>{{ item.version }}</dd>
        </dl>
        <div class="button-row">
          <button type="button" [attr.aria-pressed]="selection.has(item.id)"
            (click)="selection.toggle(item.id)">
            {{ selection.has(item.id) ? 'Видалити з обраного' : 'Додати до обраного' }}
          </button>
          @if (item.isActive && item.available > 0) {
            <a [routerLink]="['/request/new', item.id]">Оформити заявку</a>
          } @else {
            <p>Заявка недоступна: товар архівовано або залишок дорівнює нулю.</p>
          }
          <a routerLink="/catalog">Повернутися до каталогу</a>
        </div>
      </article>
    }
  `,
})
export class ResourceDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly selection = inject(SelectionService);
  protected readonly resource = signal<Resource | null>(null);
  protected readonly error = signal<ApiErrorInfo | null>(null);
  protected readonly loading = signal(false);

  constructor() {
    this.route.data.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((data) => {
      const result = data['resourceResult'] as ResourceResolution;
      if ('resource' in result) {
        this.resource.set(result.resource);
        this.error.set(null);
      } else {
        this.resource.set(null);
        this.error.set(result.error);
      }
    });
  }

  protected reload() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.loading.set(true);
    this.api.getResource(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (resource) => {
        this.resource.set(resource);
        this.error.set(null);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.error.set(getApiErrorInfo(error));
        this.loading.set(false);
      },
    });
  }
}
