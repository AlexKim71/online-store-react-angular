import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type ListResponse, type Resource } from '../../core/api/models';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

interface AdminState {
  loading: boolean;
  data?: ListResponse<Resource>;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [RouterLink, MoneyPipe],
  template: `
    <div class="section-heading">
      <h1>Керування товарами</h1>
      <a class="button-link" routerLink="/admin/create">Створити товар</a>
    </div>
    @if (state().loading) {
      <p role="status">Завантаження товарів…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>{{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (state().data; as data) {
      @if (data.items.length === 0) {
        <p class="empty-panel" role="status">Товарів немає.</p>
      } @else {
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>Товар</th><th>SKU</th><th>Бренд</th><th>Ціна</th><th>Залишок</th><th>Статус</th><th>Дії</th></tr>
            </thead>
            <tbody>
              @for (resource of data.items; track resource.id) {
                <tr>
                  <td>{{ resource.title }}</td>
                  <td>{{ resource.details.sku }}</td>
                  <td>{{ resource.details.brand }}</td>
                  <td>{{ resource.priceMinor | money }}</td>
                  <td>{{ resource.available }}</td>
                  <td>
                    @switch (resource.isActive) {
                      @case (true) { <span class="status-text">Активний</span> }
                      @case (false) { <span class="status-text">Архівований</span> }
                    }
                  </td>
                  <td class="button-row">
                    <a [routerLink]="['/catalog', resource.id]">Деталі</a>
                    <a [routerLink]="['/admin/edit', resource.id]">Редагувати</a>
                    @if (resource.isActive) {
                      <button type="button" [disabled]="archivingId() === resource.id"
                        (click)="archive(resource)">
                        {{ archivingId() === resource.id ? 'Архівація…' : 'Архівувати' }}
                      </button>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    }
    @if (actionError(); as error) {
      <section class="error-panel" role="alert"><p>{{ error.message }}</p></section>
    }
  `,
})
export class AdminComponent {
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly archivingId = signal<string | null>(null);
  protected readonly actionError = signal<ApiErrorInfo | null>(null);
  protected readonly state = toSignal<AdminState, AdminState>(
    toObservable(this.resourceState.version).pipe(
      switchMap(() => this.api.getResources({ includeInactive: true, pageSize: 100 }).pipe(
        map((data) => ({ loading: false, data })),
        catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
        startWith({ loading: true }),
      )),
    ),
    { initialValue: { loading: true } },
  );

  protected reload() {
    this.resourceState.invalidate();
  }

  protected archive(resource: Resource) {
    if (!window.confirm(`Архівувати товар «${resource.title}»?`)) return;
    this.archivingId.set(resource.id);
    this.actionError.set(null);
    this.api.archiveResource(resource.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => this.archivingId.set(null),
      error: (error: unknown) => {
        this.actionError.set(getApiErrorInfo(error));
        this.archivingId.set(null);
      },
    });
  }
}
