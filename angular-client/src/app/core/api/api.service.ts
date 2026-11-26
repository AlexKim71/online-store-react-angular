import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from './api.config';
import type {
  Category,
  ListResponse,
  Resource,
  ResourceFilters,
  ResourceInput,
  StoreRequest,
  Summary,
} from './models';
import { ResourceStateService } from '../state/resource-state.service';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);
  private readonly resourceState = inject(ResourceStateService);

  getCategories(): Observable<{ items: Category[] }> {
    return this.http.get<{ items: Category[] }>(`${this.baseUrl}/categories`);
  }

  getResources(filters: ResourceFilters = {}): Observable<ListResponse<Resource>> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== '') {
        params = params.set(key, String(value));
      }
    }
    return this.http.get<ListResponse<Resource>>(`${this.baseUrl}/resources`, { params });
  }

  getResource(id: string): Observable<Resource> {
    return this.http.get<Resource>(`${this.baseUrl}/resources/${encodeURIComponent(id)}`);
  }

  getRequests(): Observable<ListResponse<StoreRequest>> {
    return this.http.get<ListResponse<StoreRequest>>(`${this.baseUrl}/requests`);
  }

  getRequest(id: string): Observable<StoreRequest> {
    return this.http.get<StoreRequest>(`${this.baseUrl}/requests/${encodeURIComponent(id)}`);
  }

  getSummary(): Observable<Summary> {
    return this.http.get<Summary>(`${this.baseUrl}/summary`);
  }

  createResource(body: ResourceInput): Observable<Resource> {
    return this.http.post<Resource>(`${this.baseUrl}/resources`, body).pipe(
      tap(() => this.resourceState.invalidate()),
    );
  }

  updateResource(id: string, expectedVersion: number, body: ResourceInput): Observable<Resource> {
    return this.http.patch<Resource>(`${this.baseUrl}/resources/${encodeURIComponent(id)}`, {
      ...body,
      expectedVersion,
    }).pipe(tap(() => this.resourceState.invalidate()));
  }

  archiveResource(id: string): Observable<Resource> {
    return this.http.delete<Resource>(`${this.baseUrl}/resources/${encodeURIComponent(id)}`).pipe(
      tap(() => this.resourceState.invalidate()),
    );
  }

  createRequest(
    body: Pick<StoreRequest, 'resourceId' | 'quantity' | 'customerCode'>,
    idempotencyKey: string,
  ): Observable<StoreRequest> {
    return this.http.post<StoreRequest>(`${this.baseUrl}/requests`, body, {
      headers: { 'Idempotency-Key': idempotencyKey },
    }).pipe(tap(() => this.resourceState.invalidate()));
  }

  cancelRequest(id: string): Observable<StoreRequest> {
    return this.http.post<StoreRequest>(
      `${this.baseUrl}/requests/${encodeURIComponent(id)}/cancel`,
      {},
    ).pipe(tap(() => this.resourceState.invalidate()));
  }
}
