import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { createDatabaseConnection } from '../../src/main/db/sqlite';

describe('createDatabaseConnection', () => {
  const cleanupPaths: string[] = [];

  afterEach(() => {
    while (cleanupPaths.length > 0) {
      const target = cleanupPaths.pop();
      if (target && fs.existsSync(target)) {
        fs.rmSync(target, { recursive: true, force: true });
      }
    }
  });

  it('exports a createDatabaseConnection function', () => {
    expect(createDatabaseConnection).toBeTypeOf('function');
  });

  it('can create a database', () => {
    const dbPath = path.join(os.tmpdir(), `rental-app-${Date.now()}-${Math.random()}.sqlite3`);
    cleanupPaths.push(dbPath);

    const database = createDatabaseConnection(dbPath);

    expect(fs.existsSync(dbPath)).toBe(true);
    database.close();
  });

  it('enables foreign keys', () => {
    const dbPath = path.join(os.tmpdir(), `rental-app-${Date.now()}-${Math.random()}.sqlite3`);
    cleanupPaths.push(dbPath);

    const database = createDatabaseConnection(dbPath);
    const result = database.pragma('foreign_keys', { simple: true });

    expect(result).toBe(1);
    database.close();
  });

  it('enables wal mode', () => {
    const dbPath = path.join(os.tmpdir(), `rental-app-${Date.now()}-${Math.random()}.sqlite3`);
    cleanupPaths.push(dbPath);

    const database = createDatabaseConnection(dbPath);
    const result = database.pragma('journal_mode', { simple: true });

    expect(String(result).toLowerCase()).toBe('wal');
    database.close();
  });
});
