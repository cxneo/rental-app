import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'node:fs';
import { createTempDatabase, createInMemoryDatabase } from '../support/create-temp-db';

describe('T005: create-temp-db.ts', () => {
  describe('createTempDatabase', () => {
    it('should create a temporary database file', () => {
      const tempDb = createTempDatabase();
      
      expect(tempDb).toBeDefined();
      expect(tempDb.db).toBeDefined();
      expect(tempDb.filepath).toBeDefined();
      expect(typeof tempDb.close).toBe('function');
      expect(typeof tempDb.cleanup).toBe('function');
      
      // 验证文件存在
      if (tempDb.filepath !== ':memory:') {
        expect(fs.existsSync(tempDb.filepath)).toBe(true);
      }
      
      tempDb.cleanup();
    });

    it('should support prefix option', () => {
      const tempDb = createTempDatabase({ prefix: 'mytest' });
      
      if (tempDb.filepath !== ':memory:') {
        expect(tempDb.filepath.includes('mytest')).toBe(true);
      }
      
      tempDb.cleanup();
    });

    it('should execute SQL queries', () => {
      const tempDb = createTempDatabase();
      
      // 创建表
      const createResult = tempDb.db.exec(`
        CREATE TABLE test_table (
          id INTEGER PRIMARY KEY,
          name TEXT NOT NULL
        )
      `);
      expect(createResult).toBeDefined();
      
      // 插入数据
      const insert = tempDb.db.prepare('INSERT INTO test_table (name) VALUES (?)');
      const insertResult = insert.run('Test Name');
      expect(insertResult.changes).toBe(1);
      
      // 查询数据
      const select = tempDb.db.prepare('SELECT * FROM test_table WHERE id = ?');
      const row = select.get(insertResult.lastInsertRowid);
      expect(row).toBeDefined();
      expect(row?.name).toBe('Test Name');
      
      tempDb.cleanup();
    });

    it('should enable foreign keys', () => {
      const tempDb = createTempDatabase();
      
      // 检查外键是否启用
      const result = tempDb.db.pragma('foreign_keys');
      expect(result).toEqual([{ foreign_keys: 1 }]);
      
      tempDb.cleanup();
    });

    it('should close and cleanup properly', () => {
      const tempDb = createTempDatabase();
      const filepath = tempDb.filepath;
      
      // 关闭数据库
      tempDb.close();
      
      // 清理后文件应该不存在
      if (filepath !== ':memory:') {
        expect(fs.existsSync(filepath)).toBe(true); // close 不会删除文件
        
        tempDb.cleanup();
        expect(fs.existsSync(filepath)).toBe(false); // cleanup 会删除文件
      }
    });
  });

  describe('createInMemoryDatabase', () => {
    it('should create an in-memory database', () => {
      const db = createInMemoryDatabase();
      
      expect(db).toBeDefined();
      expect(db.filepath).toBe(':memory:');
      expect(db.db).toBeDefined();
      
      // 验证可以执行操作
      db.db.exec('CREATE TABLE test (id INTEGER)');
      const stmt = db.db.prepare('INSERT INTO test (id) VALUES (1)');
      const result = stmt.run();
      expect(result.changes).toBe(1);
      
      db.close();
    });
  });
});
