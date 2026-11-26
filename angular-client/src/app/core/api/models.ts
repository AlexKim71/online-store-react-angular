export interface Category {
  id: string;
  name: string;
}

export interface ResourceDetails {
  sku: string;
  brand: string;
}

export interface Resource {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  priceMinor: number;
  available: number;
  isActive: boolean;
  version: number;
  tags: string[];
  details: ResourceDetails;
}

export type RequestStatus = 'Active' | 'Cancelled';

export interface StoreRequest {
  id: string;
  resourceId: string;
  quantity: number;
  status: RequestStatus;
  unitPriceMinor: number;
  totalMinor: number;
  customerCode: string;
  createdAt: string;
}

export interface Summary {
  resourceCount: number;
  activeResourceCount: number;
  availableUnits: number;
  activeRequestCount: number;
  cancelledRequestCount: number;
  reservedUnits: number;
  activeAmountMinor: number;
}

export interface ListResponse<T> {
  items: T[];
  total: number;
  page?: number;
  pageSize?: number;
}

export interface ResourceFilters {
  q?: string;
  categoryId?: string;
  minPriceMinor?: number;
  maxPriceMinor?: number;
  minAvailable?: number;
  sort?: 'title' | 'priceAsc' | 'priceDesc';
  page?: number;
  pageSize?: number;
  includeInactive?: boolean;
}

export interface ResourceInput {
  categoryId: string;
  title: string;
  description: string;
  priceMinor: number;
  available: number;
  details: ResourceDetails;
  tags: string[];
  isActive?: boolean;
}

export interface ApiErrorInfo {
  code?: string;
  message: string;
  fields: Record<string, string>;
}

export function getApiErrorInfo(error: unknown): ApiErrorInfo {
  if (typeof error !== 'object' || error === null) {
    return { message: 'Не вдалося виконати запит.', fields: {} };
  }

  if ('error' in error && typeof error.error === 'object' && error.error !== null) {
    const envelope = error.error;
    const body = 'error' in envelope && typeof envelope.error === 'object' && envelope.error !== null
      ? envelope.error
      : envelope;
    const message = 'message' in body && typeof body.message === 'string'
      ? body.message
      : 'Не вдалося виконати запит.';
    const code = 'code' in body && typeof body.code === 'string' ? body.code : undefined;
    const fields = 'fields' in body && typeof body.fields === 'object' && body.fields !== null
      ? Object.fromEntries(
          Object.entries(body.fields).filter(
            (entry): entry is [string, string] => typeof entry[1] === 'string',
          ),
        )
      : {};
    return { code, message, fields };
  }

  if ('status' in error && typeof error.status === 'number') {
    return { message: `Помилка сервера (${error.status}). Перевірте дані.`, fields: {} };
  }

  return { message: 'Не вдалося виконати запит.', fields: {} };
}
