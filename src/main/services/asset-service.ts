import type { AssetRepository } from '../db/repositories/asset-repository';
import type { AssetUnit, AssetUnitDetail, AvailabilityQuery, KitDefinition, Product } from '@shared/types/assets';
import { createErrorResult, createSuccessResult, type AppResult } from '@shared/types/common';

export class AssetService {
  constructor(private readonly repository: AssetRepository) {}

  async listProducts(): Promise<AppResult<Product[]>> {
    try {
      const products = this.repository.findAllProducts();
      return createSuccessResult(products);
    } catch (error) {
      return this.handleError<Product[]>(error, 'Failed to list products');
    }
  }

  async listAvailableUnits(query: AvailabilityQuery): Promise<AppResult<AssetUnit[]>> {
    try {
      if (!query.productId || !query.startDate || !query.endDate) {
        return createErrorResult('VALIDATION_ERROR', 'Invalid availability query');
      }

      if (query.startDate > query.endDate) {
        return createErrorResult('VALIDATION_ERROR', 'startDate must be before or equal to endDate');
      }

      const units = this.repository.findAvailableUnits(query);
      return createSuccessResult(units);
    } catch (error) {
      return this.handleError<AssetUnit[]>(error, 'Failed to list available units');
    }
  }

  async getAssetDetail(unitId: string): Promise<AppResult<AssetUnitDetail>> {
    try {
      const detail = this.repository.findUnitById(unitId);

      if (!detail) {
        return createErrorResult('NOT_FOUND', 'Asset unit not found');
      }

      return createSuccessResult(detail);
    } catch (error) {
      return this.handleError<AssetUnitDetail>(error, 'Failed to get asset detail');
    }
  }

  private handleError<T>(error: unknown, message: string): AppResult<T> {
    const details = error instanceof Error ? error.message : String(error);
    return createErrorResult('DB_ERROR', `${message}: ${details}`);
  }
}

export function hasKitConflict(kit: KitDefinition, availableUnits: AssetUnit[]): boolean {
  const counts = new Map<string, number>();

  for (const unit of availableUnits) {
    counts.set(unit.productId, (counts.get(unit.productId) ?? 0) + 1);
  }

  return kit.items.some((item) => (counts.get(item.productId) ?? 0) < item.quantity);
}
