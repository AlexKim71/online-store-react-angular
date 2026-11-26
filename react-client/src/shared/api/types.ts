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

export interface Request {
  id: string;
  resourceId: string;
  quantity: number;
  status: 'Active' | 'Cancelled';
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
