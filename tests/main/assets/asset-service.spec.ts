import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createTempDatabase } from '../../support/create-temp-db';
import { AssetRepository } from '../../../src/main/db/repositories/asset-repository';
import { AssetService, hasKitConflict } from '../../../src/main/services/asset-service';

describe('asset service module', () => {
  let tempDb = createTempDatabase({ prefix: 'asset-module' });
  let repository: AssetRepository;
  let service: AssetService;

  beforeEach(() => {
    tempDb = createTempDatabase({ prefix: 'asset-module' });
    setupSchema(tempDb.db);
    repository = new AssetRepository(tempDb.db);
    service = new AssetService(repository);
  });

  afterEach(() => {
    tempDb.cleanup();
  });

  it('lists available units within a date range', async () => {
    const productId = repository.insertProduct({
      name: 'Mixer',
      description: 'Audio mixer',
      category: 'audio',
      dailyRate: 45
    });
    repository.insertUnit({ productId, serialNumber: 'MX-001', status: 'AVAILABLE' });

    const result = await service.listAvailableUnits({
      productId,
      startDate: '2026-04-01',
      endDate: '2026-04-02'
    });

    expect(result.success).toBe(true);
    expect(result.data?.[0].serialNumber).toBe('MX-001');
  });

  it('returns asset detail with product and current order', async () => {
    const productId = repository.insertProduct({
      name: 'Camera',
      description: 'DSLR camera',
      category: 'video',
      dailyRate: 100
    });
    const unitId = repository.insertUnit({
      productId,
      serialNumber: 'CAM-001',
      status: 'RENTED'
    });

    seedCurrentOrder(tempDb.db, unitId);

    const result = await service.getAssetDetail(unitId);

    expect(result.success).toBe(true);
    expect(result.data?.currentOrder).toBeDefined();
    expect(result.data?.product.id).toBe(productId);
  });

  it('detects kit conflict from available units', () => {
    expect(
      hasKitConflict(
        { id: 'kit', name: 'kit', items: [{ productId: 'p1', quantity: 2 }] },
        [{ id: 'u1', productId: 'p1', serialNumber: 'S1', status: 'AVAILABLE' }]
      )
    ).toBe(true);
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

function seedCurrentOrder(db: ReturnType<typeof createTempDatabase>['db'], unitId: string): void {
  const today = new Date().toISOString().slice(0, 10);
  db.prepare('INSERT INTO orders (id, status, start_date, end_date) VALUES (?, ?, ?, ?)').run('order-1', 'ACTIVE', today, today);
  db.prepare('INSERT INTO order_items (id, order_id, unit_id) VALUES (?, ?, ?)').run('item-1', 'order-1', unitId);
}
