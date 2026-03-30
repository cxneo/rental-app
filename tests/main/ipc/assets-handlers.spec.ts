import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createTempDatabase } from '../../support/create-temp-db';

const handleMock = vi.fn();

vi.mock('electron', () => ({
  ipcMain: {
    handle: handleMock
  }
}));

describe('registerAssetHandlers', () => {
  beforeEach(() => {
    handleMock.mockClear();
  });

  it('registers all channels', async () => {
    const { registerAssetHandlers } = await import('../../../src/main/ipc/assets-handlers');
    const tempDb = createTempDatabase({ prefix: 'asset-ipc' });
    setupSchema(tempDb.db);

    registerAssetHandlers(tempDb.db);

    expect(handleMock).toHaveBeenCalledTimes(3);
    expect(handleMock.mock.calls.map((call) => call[0])).toEqual([
      'assets:list-products',
      'assets:list-available-units',
      'assets:get-detail'
    ]);

    tempDb.cleanup();
  });

  it('registers list products handler', async () => {
    const { registerAssetHandlers } = await import('../../../src/main/ipc/assets-handlers');
    const tempDb = createTempDatabase({ prefix: 'asset-ipc' });
    setupSchema(tempDb.db);
    tempDb.db.prepare('INSERT INTO products (id, name, description, category, daily_rate, images) VALUES (?, ?, ?, ?, ?, ?)').run('p1', 'Camera', '4K', 'video', 100, null);

    registerAssetHandlers(tempDb.db);
    const handler = handleMock.mock.calls.find((call) => call[0] === 'assets:list-products')?.[1] as () => Promise<unknown>;
    const result = await handler();

    expect(result).toMatchObject({ success: true });
    tempDb.cleanup();
  });

  it('registers available units handler', async () => {
    const { registerAssetHandlers } = await import('../../../src/main/ipc/assets-handlers');
    const tempDb = createTempDatabase({ prefix: 'asset-ipc' });
    setupSchema(tempDb.db);
    tempDb.db.prepare('INSERT INTO products (id, name, description, category, daily_rate, images) VALUES (?, ?, ?, ?, ?, ?)').run('p1', 'Camera', '4K', 'video', 100, null);
    tempDb.db.prepare('INSERT INTO asset_units (id, product_id, serial_number, status) VALUES (?, ?, ?, ?)').run('u1', 'p1', 'C-1', 'AVAILABLE');

    registerAssetHandlers(tempDb.db);
    const handler = handleMock.mock.calls.find((call) => call[0] === 'assets:list-available-units')?.[1] as (_event: unknown, args: { productId: string; startDate: string; endDate: string }) => Promise<unknown>;
    const result = await handler({}, { productId: 'p1', startDate: '2026-01-01', endDate: '2026-01-02' });

    expect(result).toMatchObject({ success: true });
    tempDb.cleanup();
  });

  it('registers asset detail handler', async () => {
    const { registerAssetHandlers } = await import('../../../src/main/ipc/assets-handlers');
    const tempDb = createTempDatabase({ prefix: 'asset-ipc' });
    setupSchema(tempDb.db);
    tempDb.db.prepare('INSERT INTO products (id, name, description, category, daily_rate, images) VALUES (?, ?, ?, ?, ?, ?)').run('p1', 'Camera', '4K', 'video', 100, null);
    tempDb.db.prepare('INSERT INTO asset_units (id, product_id, serial_number, status) VALUES (?, ?, ?, ?)').run('u1', 'p1', 'C-1', 'AVAILABLE');

    registerAssetHandlers(tempDb.db);
    const handler = handleMock.mock.calls.find((call) => call[0] === 'assets:get-detail')?.[1] as (_event: unknown, unitId: string) => Promise<unknown>;
    const result = await handler({}, 'u1');

    expect(result).toMatchObject({ success: true });
    tempDb.cleanup();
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
