import { HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_BASE_URL } from './api.config';
import { ApiService } from './api.service';
import { demoRoleInterceptor } from './demo-role.interceptor';
import { getApiErrorInfo } from './models';
import { ResourceStateService } from '../state/resource-state.service';

describe('ApiService', () => {
  let api: ApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([demoRoleInterceptor])),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'http://127.0.0.1:4000/api' },
      ],
    });
    api = TestBed.inject(ApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('serializes the variant filters and consumes the typed list response', () => {
    let total = -1;
    api.getResources({
      categoryId: 'cat-01',
      minPriceMinor: 1200,
      maxPriceMinor: 9000,
      minAvailable: 2,
      sort: 'priceAsc',
      page: 2,
      pageSize: 8,
    }).subscribe((result) => total = result.total);

    const request = http.expectOne((candidate) => candidate.url === 'http://127.0.0.1:4000/api/resources');
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('categoryId')).toBe('cat-01');
    expect(request.request.params.get('minPriceMinor')).toBe('1200');
    expect(request.request.params.get('maxPriceMinor')).toBe('9000');
    expect(request.request.params.get('minAvailable')).toBe('2');
    expect(request.request.params.get('sort')).toBe('priceAsc');
    expect(request.request.params.get('page')).toBe('2');
    request.flush({ items: [], total: 0, page: 2, pageSize: 8 });
    expect(total).toBe(0);
  });

  it('sends the stable idempotency key and editor role for a mutation', () => {
    const state = TestBed.inject(ResourceStateService);
    const oldVersion = state.version();
    api.createRequest(
      { resourceId: 'res-01', quantity: 2, customerCode: 'DEMO-001' },
      'attempt-00000001',
    ).subscribe();

    const request = http.expectOne('http://127.0.0.1:4000/api/requests');
    expect(request.request.method).toBe('POST');
    expect(request.request.headers.get('Idempotency-Key')).toBe('attempt-00000001');
    expect(request.request.headers.get('X-Demo-Role')).toBe('editor');
    request.flush({
      id: 'req-000009',
      resourceId: 'res-01',
      quantity: 2,
      status: 'Active',
      unitPriceMinor: 100,
      totalMinor: 200,
      customerCode: 'DEMO-001',
      createdAt: '2026-11-26T13:00:00.000Z',
    });
    expect(state.version()).toBe(oldVersion + 1);
  });

  it('keeps HTTP errors as errors and exposes the API conflict code', () => {
    let receivedError: unknown;
    api.getResources().subscribe({ error: (error: unknown) => receivedError = error });

    http.expectOne('http://127.0.0.1:4000/api/resources').flush(
      { error: { code: 'DEMO_FAILURE', message: 'Temporary failure.' } },
      { status: 500, statusText: 'Server Error' },
    );

    expect(receivedError).toBeInstanceOf(HttpErrorResponse);
    expect(getApiErrorInfo(receivedError).code).toBe('DEMO_FAILURE');
    expect(getApiErrorInfo(receivedError).message).toBe('Temporary failure.');
  });
});
