import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, Observable, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, map, startWith, switchMap, tap } from 'rxjs/operators';
import { ApiService } from '../../core/api/api.service';
import {
  getApiErrorInfo,
  type ApiErrorInfo,
  type Category,
  type ListResponse,
  type Resource,
  type ResourceFilters,
} from '../../core/api/models';
import type { CategoriesResolution } from '../../core/routing/resolvers';
import { ResourceStateService } from '../../core/state/resource-state.service';
import { SelectionService } from '../../core/state/selection.service';
import { ResourceCardComponent } from '../../shared/components/resource-card.component';
import { priceRangeValidator } from './catalog.validators';

interface CatalogState {
  loading: boolean;
  data?: ListResponse<Resource>;
  error?: ApiErrorInfo;
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ResourceCardComponent],
  template: `
    <h1>Каталог товарів</h1>
    <form class="filter-form" [formGroup]="filters" (ngSubmit)="applyFilters()">
      <label>
        Пошук за назвою або описом
        <input type="search" formControlName="q" maxlength="120">
      </label>
      <label>
        Категорія
        <select formControlName="categoryId">
          <option value="">Усі категорії</option>
          @for (category of categories(); track category.id) {
            <option [value]="category.id">{{ category.name }}</option>
          }
        </select>
      </label>
      <label>
        Ціна від (грн)
        <input type="number" formControlName="minPrice" min="0" max="1000000" step="0.01">
      </label>
      <label>
        Ціна до (грн)
        <input type="number" formControlName="maxPrice" min="0" max="1000000" step="0.01">
      </label>
      <label>
        Мінімальний залишок N
        <input type="number" formControlName="minAvailable" min="1" max="10000" step="1">
      </label>
      <label>
        Сортування
        <select formControlName="sort">
          <option value="priceAsc">Ціна: від дешевших</option>
          <option value="priceDesc">Ціна: від дорожчих</option>
          <option value="title">Назва</option>
        </select>
      </label>
      <button type="submit">Застосувати</button>
      <button type="button" (click)="clearFilters()">Очистити</button>
      @if (filters.hasError('priceRange')) {
        <p class="field-error" role="alert">Мінімальна ціна не може перевищувати максимальну.</p>
      }
      @if (filters.controls.minAvailable.invalid && filters.controls.minAvailable.touched) {
        <p class="field-error" role="alert">N має бути додатним цілим числом.</p>
      }
    </form>

    @if (categoriesError(); as error) {
      <section class="error-panel" role="alert">
        <p>Не вдалося завантажити категорії: {{ error.message }}</p>
        <button type="button" (click)="reloadCategories()" [disabled]="categoriesLoading()">
          {{ categoriesLoading() ? 'Завантаження…' : 'Повторити' }}
        </button>
      </section>
    }

    @if (state().loading) {
      <p role="status">Завантаження результатів…</p>
    } @else if (state().error) {
      <section class="error-panel" role="alert">
        <p>Не вдалося завантажити каталог: {{ state().error?.message }}</p>
        <button type="button" (click)="reload()">Повторити</button>
      </section>
    } @else if (state().data; as data) {
      @if (data.items.length === 0) {
        <p class="empty-panel" role="status">За заданими умовами товари не знайдені.</p>
      } @else {
        <p>{{ data.total }} товарів; сторінка {{ page }} з {{ pageCount(data.total) }}</p>
        <div class="resource-grid" [attr.aria-busy]="state().loading">
          @for (resource of data.items; track resource.id) {
            <app-resource-card
              [resource]="resource"
              [selected]="selection.has(resource.id)"
              (selectionToggled)="selection.toggle($event)"
            />
          }
        </div>
        <nav class="pagination" aria-label="Сторінки каталогу">
          <button type="button" [disabled]="page <= 1" (click)="setPage(page - 1)">Попередня</button>
          <span>Сторінка {{ page }} / {{ pageCount(data.total) }}</span>
          <button type="button" [disabled]="page >= pageCount(data.total)" (click)="setPage(page + 1)">Наступна</button>
        </nav>
      }
    }
  `,
})
export class CatalogComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly resourceState = inject(ResourceStateService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly resourceVersion = toObservable(this.resourceState.version);
  protected readonly selection = inject(SelectionService);
  protected readonly categories = signal<Category[]>([]);
  protected readonly categoriesError = signal<ApiErrorInfo | null>(null);
  protected readonly categoriesLoading = signal(false);
  protected readonly filters = this.fb.group({
    q: ['', [Validators.maxLength(120)]],
    categoryId: [''],
    minPrice: ['', [Validators.pattern(/^(0|[1-9]\d*)(\.\d{1,2})?$/)]],
    maxPrice: ['', [Validators.pattern(/^(0|[1-9]\d*)(\.\d{1,2})?$/)]],
    minAvailable: ['', [Validators.pattern(/^[1-9]\d*$/), Validators.max(10000)]],
    sort: ['priceAsc'],
  }, { validators: priceRangeValidator });

  private readonly routeParams = this.route.queryParamMap.pipe(
    distinctUntilChanged((previous, current) => paramMapKey(previous) === paramMapKey(current)),
    tap((params) => this.syncFormFromUrl(params)),
  );

  protected readonly state = toSignal<CatalogState, CatalogState>(
    this.routeParams.pipe(
      switchMap((params) =>
        combineLatest([of(params), this.resourceVersion]).pipe(
          switchMap(([currentParams]) => this.load(currentParams)),
        ),
      ),
    ),
    { initialValue: { loading: true } },
  );

  protected get page(): number {
    const value = Number(this.route.snapshot.queryParamMap.get('page') || 1);
    return Number.isSafeInteger(value) && value > 0 ? value : 1;
  }

  constructor() {
    const categoriesResult = this.route.snapshot.data['categoriesResult'] as CategoriesResolution | undefined;
    if (categoriesResult && 'categories' in categoriesResult) {
      this.categories.set(categoriesResult.categories);
    } else if (categoriesResult && 'error' in categoriesResult) {
      this.categoriesError.set(categoriesResult.error);
    }

    this.filters.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(() => {
      if (this.filters.valid) this.applyFilters();
    });
  }

  protected applyFilters() {
    this.filters.markAllAsTouched();
    if (this.filters.invalid) return;
    const value = this.filters.getRawValue();
    const minPriceMinor = value.minPrice ? toMinor(value.minPrice) : null;
    const maxPriceMinor = value.maxPrice ? toMinor(value.maxPrice) : null;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: value.q.trim() || null,
        categoryId: value.categoryId || null,
        minPriceMinor,
        maxPriceMinor,
        minAvailable: value.minAvailable || null,
        sort: value.sort || 'priceAsc',
        page: 1,
      },
      queryParamsHandling: 'merge',
    });
  }

  protected clearFilters() {
    this.filters.reset({
      q: '',
      categoryId: '',
      minPrice: '',
      maxPrice: '',
      minAvailable: '',
      sort: 'priceAsc',
    }, { emitEvent: false });
    this.applyFilters();
  }

  protected setPage(page: number) {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page },
      queryParamsHandling: 'merge',
    });
  }

  protected pageCount(total: number): number {
    return Math.max(1, Math.ceil(total / 8));
  }

  protected reload() {
    this.resourceState.invalidate();
  }

  protected reloadCategories() {
    this.categoriesLoading.set(true);
    this.api.getCategories().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ items }) => {
        this.categories.set(items);
        this.categoriesError.set(null);
        this.categoriesLoading.set(false);
      },
      error: (error: unknown) => {
        this.categoriesError.set(getApiErrorInfo(error));
        this.categoriesLoading.set(false);
      },
    });
  }

  private load(params: ParamMap): Observable<CatalogState> {
    const filters = filtersFromParams(params);
    return this.api.getResources({ ...filters, pageSize: 8 }).pipe(
      map((data) => ({ loading: false, data })),
      catchError((error: unknown) => of({ loading: false, error: getApiErrorInfo(error) })),
      startWith({ loading: true }),
    );
  }

  private syncFormFromUrl(params: ParamMap) {
    const minPriceMinor = params.get('minPriceMinor');
    const maxPriceMinor = params.get('maxPriceMinor');
    this.filters.patchValue({
      q: params.get('q') || '',
      categoryId: params.get('categoryId') || '',
      minPrice: minPriceMinor && /^\d+$/.test(minPriceMinor) ? (Number(minPriceMinor) / 100).toFixed(2) : '',
      maxPrice: maxPriceMinor && /^\d+$/.test(maxPriceMinor) ? (Number(maxPriceMinor) / 100).toFixed(2) : '',
      minAvailable: params.get('minAvailable') || '',
      sort: params.get('sort') || 'priceAsc',
    }, { emitEvent: false });
  }

}

function filtersFromParams(params: ParamMap): ResourceFilters {
  const filters: ResourceFilters = {
    q: params.get('q') || undefined,
    categoryId: params.get('categoryId') || undefined,
    sort: (params.get('sort') as ResourceFilters['sort']) || 'priceAsc',
    page: parsePositiveInteger(params.get('page')) || 1,
  };
  const minPrice = parseNonNegativeInteger(params.get('minPriceMinor'));
  const maxPrice = parseNonNegativeInteger(params.get('maxPriceMinor'));
  const minAvailable = parsePositiveInteger(params.get('minAvailable'));
  if (minPrice !== null) filters.minPriceMinor = minPrice;
  if (maxPrice !== null) filters.maxPriceMinor = maxPrice;
  if (minAvailable !== null) filters.minAvailable = minAvailable;
  return filters;
}

function parseNonNegativeInteger(value: string | null): number | null {
  if (!value || !/^(0|[1-9]\d*)$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : null;
}

function parsePositiveInteger(value: string | null): number | null {
  const number = parseNonNegativeInteger(value);
  return number !== null && number > 0 ? number : null;
}

function toMinor(value: string): number | null {
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ''] = value.split('.');
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(amount) && amount <= 100_000_000 ? amount : null;
}

function paramMapKey(params: ParamMap): string {
  return JSON.stringify(params.keys.map((key) => [key, params.getAll(key)]));
}
