import { Component, DestroyRef, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, of } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Resource, type StoreRequest } from '../../core/api/models';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

interface RequestDetailState {
  loading: boolean;
  request?: StoreRequest;
  resource?: Resource;
  resourceError?: ApiErrorInfo;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [DatePipe, RouterLink, StatusBadgeComponent, MoneyPipe],
  template: `
    <h1>Деталі заявки</h1>
    @if (state().loading) {
      <p role="status">Завантаження…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>{{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (state().request; as request) {
      <section class="panel">
        <p><strong>ID:</strong> {{ request.id }}</p>
        <p><strong>Статус:</strong> <app-status-badge [status]="request.status" /></p>
        <p><strong>Товар:</strong>
          @if (state().resource; as resource) {
            <a [routerLink]="['/catalog', resource.id]">{{ resource.title }}</a>
          } @else {
            @if (state().resourceError; as resourceError) {
              <span class="error-text" role="alert">
                {{ resourceError.message }}
                <button type="button" (click)="reload()">Повторити завантаження товару</button>
              </span>
            } @else {
              {{ request.resourceId }}
            }
          }
        </p>
        <p><strong>Кількість:</strong> {{ request.quantity }} одиниць</p>
        <p><strong>Ціна на момент створення:</strong> {{ request.unitPriceMinor | money }}</p>
        <p><strong>Підсумок:</strong> {{ request.totalMinor | money }}</p>
        <p><strong>Створено:</strong> {{ request.createdAt | date:'yyyy-MM-dd HH:mm:ss':'UTC' }} UTC</p>
        <p><strong>Код клієнта:</strong> {{ request.customerCode }}</p>
        <a routerLink="/requests">Повернутися до заявок</a>
      </section>
    } @else {
      <p role="status">Заявку не знайдено.</p>
    }
  `,
})
export class RequestDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  protected readonly state = toSignal<RequestDetailState, RequestDetailState>(
    combineLatest([
      this.route.paramMap,
      toObservable(this.resourceState.version),
    ]).pipe(
      switchMap(([params]) => {
        const id = params.get('id');
        if (!id) return of<RequestDetailState>({ loading: false, error: { message: 'Не вказано ID заявки.', fields: {} } });
        return this.api.getRequest(id).pipe(
          switchMap((request) =>
            this.api.getResource(request.resourceId).pipe(
              map((resource) => ({ loading: false, request, resource })),
              catchError((error: unknown) =>
                of({ loading: false, request, resourceError: getApiErrorInfo(error) }),
              ),
            ),
          ),
          catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
          startWith({ loading: true }),
        );
      }),
    ),
    { initialValue: { loading: true } },
  );

  protected reload() {
    this.resourceState.invalidate();
  }
}
