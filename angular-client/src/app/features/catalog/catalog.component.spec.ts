import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, Observable, of, Subscriber, throwError } from 'rxjs';
import { vi } from 'vitest';
import type { ListResponse, Resource, ResourceFilters } from '../../core/api/models';
import { ApiService } from '../../core/api/api.service';
import { CatalogComponent } from './catalog.component';

function createResource(title: string): Resource {
  return {
    id: 'res-01',
    categoryId: 'cat-01',
    title,
    description: '',
    priceMinor: 1200,
    available: 2,
    isActive: true,
    version: 1,
    tags: [],
    details: { sku: 'SKU-01', brand: 'Brand' },
  };
}

function createRoute(initialQuery: Record<string, string> = {}) {
  const queryParamMap = new BehaviorSubject(convertToParamMap(initialQuery));
  const route = {
    queryParamMap: queryParamMap.asObservable(),
    snapshot: {
      queryParamMap: convertToParamMap(initialQuery),
      data: { categoriesResult: { categories: [] } },
    },
  };
  return { queryParamMap, route };
}

describe('CatalogComponent asynchronous recovery', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('ignores a stale GET response after the filter query changes', async () => {
    const { queryParamMap, route } = createRoute({ q: 'old' });
    let oldRequest: Subscriber<ListResponse<Resource>> | undefined;
    let newRequest: Subscriber<ListResponse<Resource>> | undefined;
    const api = {
      getResources: vi.fn((filters: ResourceFilters) =>
        new Observable<ListResponse<Resource>>((subscriber) => {
          if (filters.q === 'old') oldRequest = subscriber;
          if (filters.q === 'new') newRequest = subscriber;
        }),
      ),
    };

    await TestBed.configureTestingModule({
      imports: [CatalogComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: route },
        { provide: ApiService, useValue: api },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(CatalogComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    queryParamMap.next(convertToParamMap({ q: 'new' }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(oldRequest?.closed).toBe(true);
    newRequest?.next({ items: [createResource('Актуальний товар')], total: 1, page: 1, pageSize: 8 });
    oldRequest?.next({ items: [createResource('Застарілий товар')], total: 1, page: 1, pageSize: 8 });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Актуальний товар');
    expect(fixture.nativeElement.textContent).not.toContain('Застарілий товар');
    fixture.destroy();
  });

  it('retries the catalog GET after an HTTP 500 response', async () => {
    const { route } = createRoute();
    const api = {
      getResources: vi.fn()
        .mockReturnValueOnce(throwError(() => ({ status: 500, message: 'Помилка сервера' })))
        .mockReturnValueOnce(of({ items: [], total: 0, page: 1, pageSize: 8 })),
    };

    await TestBed.configureTestingModule({
      imports: [CatalogComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: route },
        { provide: ApiService, useValue: api },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(CatalogComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Не вдалося завантажити каталог');
    const buttons = fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    const retry = Array.from(buttons)
      .find((button) => button.textContent?.includes('Повторити'));
    expect(retry).toBeTruthy();
    retry?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(api.getResources).toHaveBeenCalledTimes(2);
    expect(fixture.nativeElement.textContent).toContain('За заданими умовами товари не знайдені.');
    fixture.destroy();
  });
});
