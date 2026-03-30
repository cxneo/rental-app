import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createTempDatabase } from '../../support/create-temp-db';
import { AssetRepository } from '../../../src/main/db/repositories/asset-repository';
import { AssetService, hasKitConflict } from '../../../src/main/services/asset-service';

describe('AssetService', () => {
  let tempDb = createTempDatabase({ prefix: 'asset-service' });
  let repository: AssetRepository;
  let service: AssetService;

  beforeEach(() => {
    tempDb = createTempDatabase({ prefix: 'asset-service' });
    setupSchema(tempDb.db);
    repository = new AssetRepository(tempDb.db);
    service = new AssetService(repository);
  });

  afterEach(() => {
    tempDb.cleanup();
  });

  it('listProducts returns products', async () => {
    repository.insertProduct({
      name: 'Camera',
      description: '4K camera',
      category: 'video',
      dailyRate: 120
    });

    const result = await service.listProducts();

    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(1);
  });

  it('listAvailableUnits filters by date range', async () => {
    const productId = repository.insertProduct({
      name: 'Tripod',
      description: 'Tripod',
      category: 'support',
      dailyRate: 20
    });
    repository.insertUnit({ productId, serialNumber: 'T-001', status: 'AVAILABLE' });

    const result = await service.listAvailableUnits({
      productId,
      startDate: '2026-03-01',
      endDate: '2026-03-03'
    });

    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(1);
  });

  it('getAssetDetail returns full asset info', async () => {
    const productId = repository.insertProduct({
      name: 'Light',
      description: 'LED light',
      category: 'lighting',
      dailyRate: 30
    });
    const unitId = repository.insertUnit({
      productId,
      serialNumber: 'L-001',
      status: 'RENTED'
    });

    const result = await service.getAssetDetail(unitId);

    expect(result.success).toBe(true);
    expect(result.data?.product.id).toBe(productId);
  });

  it('returns error results for invalid input and missing records', async () => {
    const invalid = await service.listAvailableUnits({
      productId: '',
      startDate: '2026-03-05',
      endDate: '2026-03-01'
    } as never);

    const missing = await service.getAssetDetail('missing');

    expect(invalid.success).toBe(false);
    expect(invalid.code).toBe('VALIDATION_ERROR');
    expect(missing.success).toBe(false);
    expect(missing.code).toBe('NOT_FOUND');
  });

  it('detects kit conflicts', () => {
    const conflict = hasKitConflict(
      {
        id: 'kit-1',
        name: 'Starter kit',
        items: [{ productId: 'camera', quantity: 2 }]
      },
      [{ id: 'u-1', productId: 'camera', serialNumber: 'C-1', status: 'AVAILABLE' }]
    );

    expect(conflict).toBe(true);
  });
});

function setupSchema(db: ReturnType<typeof createTempDatabase>['db']): void {
  db.exec(`
    CREATE TABLE products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      daily_rate REAL NOT NULL,
      images TEXT
    );

    CREATE TABLE asset_units (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      serial_number TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL,
      purchase_date TEXT,
      location TEXT,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    );

    CREATE TABLE orders (
      id TEXT PRIMARY KEY,
      status TEXT NOT NULL,
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL
    );

    CREATE TABLE order_items (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      unit_id TEXT NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
      FOREIGN KEY (unit_id) REFERENCES asset_units(id) ON DELETE CASCADE
    );
  `);
}
