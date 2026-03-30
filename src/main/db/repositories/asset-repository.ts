import Database from 'better-sqlite3';
import type { AssetUnit, AssetUnitDetail, AvailabilityQuery, CreateAssetUnitInput, CreateProductInput, Product, UpdateAssetUnitInput, UpdateProductInput } from '@shared/types/assets';

type SqliteDatabase = InstanceType<typeof Database>;

type ProductRow = {
  id: string;
  name: string;
  description: string;
  category: string;
  daily_rate: number;
  images: string | null;
};

type UnitRow = {
  id: string;
  product_id: string;
  serial_number: string;
  status: string;
  purchase_date: string | null;
  location: string | null;
};

type UnitDetailRow = UnitRow & {
  product_name: string;
  product_description: string;
  product_category: string;
  product_daily_rate: number;
  product_images: string | null;
  order_id: string | null;
  order_status: string | null;
  order_start_date: string | null;
  order_end_date: string | null;
};

export class AssetRepository {
  private readonly findAllProductsStmt;
  private readonly findProductByIdStmt;
  private readonly findUnitsByProductIdStmt;
  private readonly findUnitByIdStmt;
  private readonly findAvailableUnitsStmt;
  private readonly insertProductStmt;
  private readonly updateProductStmt;
  private readonly insertUnitStmt;
  private readonly updateUnitStmt;
  private readonly deleteProductStmt;
  private readonly deleteUnitStmt;

  constructor(private readonly db: SqliteDatabase) {
    this.findAllProductsStmt = this.db.prepare('SELECT id, name, description, category, daily_rate, images FROM products ORDER BY name ASC');
    this.findProductByIdStmt = this.db.prepare('SELECT id, name, description, category, daily_rate, images FROM products WHERE id = ?');
    this.findUnitsByProductIdStmt = this.db.prepare('SELECT id, product_id, serial_number, status, purchase_date, location FROM asset_units WHERE product_id = ? ORDER BY serial_number ASC');
    this.findUnitByIdStmt = this.db.prepare(`
      SELECT
        u.id,
        u.product_id,
        u.serial_number,
        u.status,
        u.purchase_date,
        u.location,
        p.name AS product_name,
        p.description AS product_description,
        p.category AS product_category,
        p.daily_rate AS product_daily_rate,
        p.images AS product_images,
        o.id AS order_id,
        o.status AS order_status,
        o.start_date AS order_start_date,
        o.end_date AS order_end_date
      FROM asset_units u
      INNER JOIN products p ON p.id = u.product_id
      LEFT JOIN order_items oi ON oi.unit_id = u.id
      LEFT JOIN orders o ON o.id = oi.order_id
        AND o.status NOT IN ('CANCELLED', 'COMPLETED')
        AND date('now') BETWEEN o.start_date AND o.end_date
      WHERE u.id = ?
      GROUP BY u.id
    `);
    this.findAvailableUnitsStmt = this.db.prepare(`
      SELECT u.id, u.product_id, u.serial_number, u.status, u.purchase_date, u.location
      FROM asset_units u
      WHERE u.product_id = ?
        AND NOT EXISTS (
          SELECT 1
          FROM order_items oi
          INNER JOIN orders o ON o.id = oi.order_id
          WHERE oi.unit_id = u.id
            AND o.status NOT IN ('CANCELLED', 'COMPLETED')
            AND o.start_date <= ?
            AND o.end_date >= ?
        )
      ORDER BY u.serial_number ASC
    `);
    this.insertProductStmt = this.db.prepare('INSERT INTO products (id, name, description, category, daily_rate, images) VALUES (?, ?, ?, ?, ?, ?)');
    this.updateProductStmt = this.db.prepare('UPDATE products SET name = COALESCE(?, name), description = COALESCE(?, description), category = COALESCE(?, category), daily_rate = COALESCE(?, daily_rate), images = COALESCE(?, images) WHERE id = ?');
    this.insertUnitStmt = this.db.prepare('INSERT INTO asset_units (id, product_id, serial_number, status, purchase_date, location) VALUES (?, ?, ?, ?, ?, ?)');
    this.updateUnitStmt = this.db.prepare('UPDATE asset_units SET product_id = COALESCE(?, product_id), serial_number = COALESCE(?, serial_number), status = COALESCE(?, status), purchase_date = COALESCE(?, purchase_date), location = COALESCE(?, location) WHERE id = ?');
    this.deleteProductStmt = this.db.prepare('DELETE FROM products WHERE id = ?');
    this.deleteUnitStmt = this.db.prepare('DELETE FROM asset_units WHERE id = ?');
  }

  findAllProducts(): Product[] {
    return this.findAllProductsStmt.all().map((row: ProductRow) => this.mapProductRow(row));
  }

  findProductById(id: string): Product | null {
    const row = this.findProductByIdStmt.get(id) as ProductRow | undefined;
    return row ? this.mapProductRow(row) : null;
  }

  findUnitsByProductId(productId: string): AssetUnit[] {
    return this.findUnitsByProductIdStmt.all(productId).map((row: UnitRow) => this.mapUnitRow(row));
  }

  findUnitById(id: string): AssetUnitDetail | null {
    const row = this.findUnitByIdStmt.get(id) as UnitDetailRow | undefined;
    return row ? this.mapUnitDetailRow(row) : null;
  }

  findAvailableUnits(query: AvailabilityQuery): AssetUnit[] {
    return this.findAvailableUnitsStmt.all(query.productId, query.endDate, query.startDate).map((row: UnitRow) => this.mapUnitRow(row));
  }

  insertProduct(input: CreateProductInput): string {
    const id = `prod_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`;
    this.insertProductStmt.run(id, input.name, input.description, input.category, input.dailyRate, this.serializeImages(input.images));
    return id;
  }

  updateProduct(input: UpdateProductInput): boolean {
    const result = this.updateProductStmt.run(input.name ?? null, input.description ?? null, input.category ?? null, input.dailyRate ?? null, this.serializeImages(input.images), input.id);
    return result.changes > 0;
  }

  insertUnit(input: CreateAssetUnitInput): string {
    const id = `unit_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`;
    this.insertUnitStmt.run(id, input.productId, input.serialNumber, input.status, input.purchaseDate ?? null, input.location ?? null);
    return id;
  }

  updateUnit(input: UpdateAssetUnitInput): boolean {
    const result = this.updateUnitStmt.run(input.productId ?? null, input.serialNumber ?? null, input.status ?? null, input.purchaseDate ?? null, input.location ?? null, input.id);
    return result.changes > 0;
  }

  deleteProduct(id: string): boolean {
    const result = this.deleteProductStmt.run(id);
    return result.changes > 0;
  }

  deleteUnit(id: string): boolean {
    const result = this.deleteUnitStmt.run(id);
    return result.changes > 0;
  }

  private mapProductRow(row: ProductRow): Product {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      category: row.category,
      dailyRate: row.daily_rate,
      images: this.parseImages(row.images)
    };
  }

  private mapUnitRow(row: UnitRow): AssetUnit {
    return {
      id: row.id,
      productId: row.product_id,
      serialNumber: row.serial_number,
      status: row.status,
      purchaseDate: row.purchase_date ?? undefined,
      location: row.location ?? undefined
    };
  }

  private mapUnitDetailRow(row: UnitDetailRow): AssetUnitDetail {
    return {
      ...this.mapUnitRow(row),
      product: {
        id: row.product_id,
        name: row.product_name,
        description: row.product_description,
        category: row.product_category,
        dailyRate: row.product_daily_rate,
        images: this.parseImages(row.product_images)
      },
      currentOrder: row.order_id
        ? {
            id: row.order_id,
            status: row.order_status ?? 'UNKNOWN',
            startDate: row.order_start_date ?? '',
            endDate: row.order_end_date ?? ''
          }
        : undefined
    };
  }

  private parseImages(images: string | null): string[] | undefined {
    if (!images) {
      return undefined;
    }

    try {
      const parsed = JSON.parse(images) as unknown;
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : undefined;
    } catch {
      return undefined;
    }
  }

  private serializeImages(images?: string[]): string | null {
    return images && images.length > 0 ? JSON.stringify(images) : null;
  }
}
