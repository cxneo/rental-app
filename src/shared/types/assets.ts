import type { EntityId, ISODate } from './common';

export type { EntityId } from './common';

export interface Product {
  id: EntityId;
  name: string;
  description: string;
  category: string;
  dailyRate: number;
  images?: string[];
}

export interface AssetUnit {
  id: EntityId;
  productId: EntityId;
  serialNumber: string;
  status: string;
  purchaseDate?: ISODate;
  location?: string;
}

export interface KitDefinition {
  id: EntityId;
  name: string;
  items: {
    productId: EntityId;
    quantity: number;
  }[];
}

export interface AvailabilityQuery {
  productId: EntityId;
  startDate: ISODate;
  endDate: ISODate;
}

export interface AssetOrderSummary {
  id: EntityId;
  status: string;
  startDate: ISODate;
  endDate: ISODate;
}

export interface AssetUnitDetail extends AssetUnit {
  product: Product;
  currentOrder?: AssetOrderSummary | null;
}

export interface CreateProductInput {
  name: string;
  description: string;
  category: string;
  dailyRate: number;
  images?: string[];
}

export interface UpdateProductInput {
  id: EntityId;
  name?: string;
  description?: string;
  category?: string;
  dailyRate?: number;
  images?: string[];
}

export interface CreateAssetUnitInput {
  productId: EntityId;
  serialNumber: string;
  status: string;
  purchaseDate?: ISODate;
  location?: string;
}

export interface UpdateAssetUnitInput {
  id: EntityId;
  productId?: EntityId;
  serialNumber?: string;
  status?: string;
  purchaseDate?: ISODate;
  location?: string;
}
