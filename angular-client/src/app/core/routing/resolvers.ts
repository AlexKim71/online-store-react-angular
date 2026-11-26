import { inject } from '@angular/core';
import type { ResolveFn } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { ApiService } from '../api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Category, type Resource } from '../api/models';

export type CategoriesResolution =
  | { categories: Category[] }
  | { error: ApiErrorInfo };

export type ResourceResolution =
  | { resource: Resource }
  | { error: ApiErrorInfo };

export const categoriesResolver: ResolveFn<CategoriesResolution> = () =>
  inject(ApiService).getCategories().pipe(
    map(({ items }) => ({ categories: items })),
    catchError((error: unknown) => of({ error: getApiErrorInfo(error) })),
  );

export const resourceResolver: ResolveFn<ResourceResolution> = (route) => {
  const id = route.paramMap.get('id');
  if (!id) return of({ error: { message: 'Не вказано ID товару.', fields: {} } });
  return inject(ApiService).getResource(id).pipe(
    map((resource) => ({ resource })),
    catchError((error: unknown) => of({ error: getApiErrorInfo(error) })),
  );
};
