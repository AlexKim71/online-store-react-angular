import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type ListResponse, type StoreRequest } from '../../core/api/models';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

interface RequestsState {
  loading: boolean;
  data?: ListResponse<StoreRequest>;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [DatePipe, RouterLink, StatusBadgeComponent, MoneyPipe],
  template: `
    <h1>Заявки</h1>
    @if (state().loading) {
      <p role="status">Завантаження заявок…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>{{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (state().data; as data) {
      @if (data.items.length === 0) {
        <p class="empty-panel" role="status">Заявок поки немає.</p>
      } @else {
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>ID</th><th>Створено (UTC)</th><th>Статус</th><th>Кількість</th><th>Сума</th><th>Дії</th></tr>
            </thead>
            <tbody>
              @for (request of data.items; track request.id) {
                <tr>
                  <td>{{ request.id }}</td>
                  <td>{{ request.createdAt | date:'yyyy-MM-dd HH:mm:ss':'UTC' }} UTC</td>
                  <td><app-status-badge [status]="request.status" /></td>
                  <td>{{ request.quantity }}</td>
                  <td>{{ request.totalMinor | money }}</td>
                  <td class="button-row">
                    <a [routerLink]="['/requests', request.id]">Деталі</a>
                    @if (request.status === 'Active') {
                      <button type="button" [disabled]="cancellingId() === request.id"
                        (click)="cancel(request.id)">
                        {{ cancellingId() === request.id ? 'Скасування…' : 'Скасувати' }}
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
export class RequestsComponent {
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly cancellingId = signal<string | null>(null);
  protected readonly actionError = signal<ApiErrorInfo | null>(null);
  protected readonly state = toSignal<RequestsState, RequestsState>(
    toObservable(this.resourceState.version).pipe(
      switchMap(() => this.api.getRequests().pipe(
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

  protected cancel(id: string) {
    this.cancellingId.set(id);
    this.actionError.set(null);
    this.api.cancelRequest(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => this.cancellingId.set(null),
      error: (error: unknown) => {
        this.actionError.set(getApiErrorInfo(error));
        this.cancellingId.set(null);
      },
    });
  }
}
