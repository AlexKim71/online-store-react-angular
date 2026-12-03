import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, of, Subject } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Resource } from '../../core/api/models';
import { SelectionService } from '../../core/state/selection.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

interface ResourceState {
  loading: boolean;
  resource?: Resource;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [RouterLink, MoneyPipe],
  template: `
    @if (state().loading) {
      <p role="status">Завантаження товару…</p>
    } @else if (state().error; as loadError) {
      <section class="error-panel" role="alert">
        <h1>Не вдалося завантажити товар</h1>
        <p>{{ loadError.message }}</p>
        <button type="button" (click)="reload()">Спробувати ще раз</button>
      </section>
    } @else if (state().resource; as item) {
      <article class="panel">
        <h1>{{ item.title }}</h1>
        <p>{{ item.description || 'Опис відсутній.' }}</p>
        <dl class="resource-details">
          <dt>Артикул</dt><dd>{{ item.details.sku }}</dd>
          <dt>Бренд</dt><dd>{{ item.details.brand }}</dd>
          <dt>Ціна</dt><dd>{{ item.priceMinor | money }}</dd>
          <dt>Доступно</dt><dd>{{ item.available }} одиниць</dd>
          <dt>Стан</dt><dd>{{ item.isActive ? 'Активний' : 'Заархівований' }}</dd>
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
            <p>Заявка недоступна: товар заархівовано або залишок дорівнює нулю.</p>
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
  private readonly reloads = new Subject<void>();
  protected readonly selection = inject(SelectionService);
  protected readonly state = toSignal<ResourceState, ResourceState>(
    combineLatest([
      this.route.paramMap,
      this.reloads.pipe(startWith(undefined)),
    ]).pipe(
      switchMap(([params]) => {
        const id = params.get('id');
        if (!id) {
          return of<ResourceState>({
            loading: false,
            error: { message: 'Не вказано ID товару.', fields: {} },
          });
        }
        return this.api.getResource(id).pipe(
          map((resource) => ({ loading: false, resource })),
          catchError((error: unknown) =>
            of<ResourceState>({ loading: false, error: getApiErrorInfo(error) }),
          ),
          startWith({ loading: true }),
        );
      }),
    ),
    { initialValue: { loading: true } },
  );

  protected reload() {
    this.reloads.next();
  }
}
