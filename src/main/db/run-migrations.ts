import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type MigrationDatabase = {
  exec(sql: string): unknown;
};

export function runMigrations(database: MigrationDatabase): void {
  const migrationPath = join(process.cwd(), 'src', 'main', 'db', 'migrations', '0001_base.sql');
  const migrationSql = readFileSync(migrationPath, 'utf-8');

  database.exec(migrationSql);
}
