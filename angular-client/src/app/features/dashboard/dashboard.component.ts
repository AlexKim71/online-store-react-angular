import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, forkJoin, of } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type ListResponse, type Resource, type Summary } from '../../core/api/models';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { SelectionService } from '../../core/state/selection.service';
import { ContentPanelComponent } from '../../shared/components/content-panel.component';
import { ResourceCardComponent } from '../../shared/components/resource-card.component';

interface DashboardState {
  loading: boolean;
  summary?: Summary;
  resources?: ListResponse<Resource>;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [RouterLink, ContentPanelComponent, ResourceCardComponent],
  template: `
    <h1>Дашборд</h1>
    @if (state().loading) {
      <p role="status">Завантаження підсумків…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>{{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (state().summary; as summary) {
      <div class="summary-grid">
        <app-content-panel title="Товари"><p class="summary-value">{{ summary.resourceCount }}</p></app-content-panel>
        <app-content-panel title="Активні заявки"><p class="summary-value">{{ summary.activeRequestCount }}</p></app-content-panel>
        <app-content-panel title="Доступно одиниць"><p class="summary-value">{{ summary.availableUnits }}</p></app-content-panel>
      </div>
    }

    <section class="section-block">
      <div class="section-heading">
        <h2>Обрані товари ({{ selection.selectedCount() }})</h2>
        <a routerLink="/catalog">Відкрити каталог</a>
      </div>
      @if (selectedResources().length === 0) {
        <p>Поки немає обраних товарів.</p>
      } @else {
        <div class="resource-grid">
          @for (resource of selectedResources(); track resource.id) {
            <app-resource-card
              [resource]="resource"
              [selected]="true"
              (selectionToggled)="selection.toggle($event)"
            />
          }
        </div>
      }
    </section>
  `,
})
export class DashboardComponent {
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  protected readonly selection = inject(SelectionService);
  protected readonly state = toSignal<DashboardState, DashboardState>(
    toObservable(this.resourceState.version).pipe(
      switchMap(() =>
        forkJoin({
          summary: this.api.getSummary(),
          resources: this.api.getResources({ includeInactive: true, pageSize: 100 }),
        }).pipe(
          map((result) => ({ loading: false, ...result })),
          catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
          startWith({ loading: true }),
        ),
      ),
    ),
    { initialValue: { loading: true } },
  );
  protected readonly selectedResources = computed(() => {
    const ids = this.selection.selectedIds();
    return this.state().resources?.items.filter((resource) => ids.includes(resource.id)) ?? [];
  });

  protected reload() {
    this.resourceState.invalidate();
  }
}
