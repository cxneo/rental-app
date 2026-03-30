import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createTempDatabase } from '../../support/create-temp-db';
import { AssetRepository } from '../../../src/main/db/repositories/asset-repository';

describe('AssetRepository', () => {
  let tempDb = createTempDatabase({ prefix: 'asset-repository' });
  let repository: AssetRepository;

  beforeEach(() => {
    tempDb = createTempDatabase({ prefix: 'asset-repository' });
    setupSchema(tempDb.db);
    repository = new AssetRepository(tempDb.db);
  });

  afterEach(() => {
    tempDb.cleanup();
  });

  it('findAllProducts', () => {
    const productId = repository.insertProduct({
      name: 'Camera',
      description: '4K camera',
      category: 'video',
      dailyRate: 120,
      images: ['camera.png']
    });

    const products = repository.findAllProducts();

    expect(products).toHaveLength(1);
    expect(products[0]).toMatchObject({ id: productId, name: 'Camera', images: ['camera.png'] });
  });

  it('findProductById', () => {
    const productId = repository.insertProduct({
      name: 'Lens',
      description: 'Zoom lens',
      category: 'accessory',
      dailyRate: 50
    });

    const product = repository.findProductById(productId);

    expect(product).toMatchObject({ id: productId, name: 'Lens' });
  });

  it('findUnitsByProductId', () => {
    const productId = repository.insertProduct({
      name: 'Tripod',
      description: 'Stable tripod',
      category: 'support',
      dailyRate: 20
    });
    repository.insertUnit({ productId, serialNumber: 'T-001', status: 'AVAILABLE' });

    const units = repository.findUnitsByProductId(productId);

    expect(units).toHaveLength(1);
    expect(units[0]).toMatchObject({ productId, serialNumber: 'T-001' });
  });

  it('insertProduct and insertUnit', () => {
    const productId = repository.insertProduct({
      name: 'Light',
      description: 'LED light',
      category: 'lighting',
      dailyRate: 30
    });
    const unitId = repository.insertUnit({
      productId,
      serialNumber: 'L-001',
      status: 'AVAILABLE',
      location: 'Shelf A'
    });

    expect(repository.findProductById(productId)).not.toBeNull();
    expect(repository.findUnitById(unitId)).not.toBeNull();
  });

  it('updateProduct and updateUnit', () => {
    const productId = repository.insertProduct({
      name: 'Speaker',
      description: 'Portable speaker',
      category: 'audio',
      dailyRate: 25
    });
    const unitId = repository.insertUnit({
      productId,
      serialNumber: 'S-001',
      status: 'AVAILABLE'
    });

    expect(repository.updateProduct({ id: productId, name: 'Speaker Pro' })).toBe(true);
    expect(repository.updateUnit({ id: unitId, status: 'MAINTENANCE' })).toBe(true);
    expect(repository.findProductById(productId)?.name).toBe('Speaker Pro');
    expect(repository.findUnitById(unitId)?.status).toBe('MAINTENANCE');
  });

  it('deleteProduct and deleteUnit', () => {
    const productId = repository.insertProduct({
      name: 'Mic',
      description: 'Wireless mic',
      category: 'audio',
      dailyRate: 18
    });
    const unitId = repository.insertUnit({
      productId,
      serialNumber: 'M-001',
      status: 'AVAILABLE'
    });

    expect(repository.deleteUnit(unitId)).toBe(true);
    expect(repository.deleteProduct(productId)).toBe(true);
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
