import Database from 'better-sqlite3';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { randomBytes } from 'node:crypto';

export interface TempDatabase {
  db: Database.Database;
  filepath: string;
  close: () => void;
  cleanup: () => void;
}

/**
 * 创建临时 SQLite 数据库（用于测试）
 * @param options 可选配置
 * @returns TempDatabase 对象，包含数据库实例和清理方法
 */
export function createTempDatabase(options?: {
  prefix?: string;
  inMemory?: boolean;
}): TempDatabase {
  const prefix = options?.prefix ?? 'test';
  
  // 生成唯一的数据库文件名
  const randomSuffix = randomBytes(4).toString('hex');
  const timestamp = Date.now();
  
  let filepath: string;
  
  if (options?.inMemory) {
    filepath = ':memory:';
  } else {
    // 使用系统临时目录
    const tmpDir = process.env.TMPDIR || process.env.TEMP || '/tmp';
    const dbName = `${prefix}-${timestamp}-${randomSuffix}.db`;
    filepath = path.join(tmpDir, dbName);
  }
  
  // 打开数据库连接
  const db = new Database(filepath);
  
  // 启用外键约束
  db.pragma('foreign_keys = ON');
  
  // 启用 WAL 模式以获得更好的并发性能
  if (!options?.inMemory) {
    db.pragma('journal_mode = WAL');
  }
  
  return {
    db,
    filepath,
    close: () => {
      db.close();
    },
    cleanup: () => {
      try {
        db.close();
        if (!options?.inMemory && filepath !== ':memory:') {
          // 尝试删除数据库文件
          if (fs.existsSync(filepath)) {
            fs.unlinkSync(filepath);
          }
          // 删除 WAL 文件
          const walFile = `${filepath}-wal`;
          if (fs.existsSync(walFile)) {
            fs.unlinkSync(walFile);
          }
          // 删除 SHM 文件
          const shmFile = `${filepath}-shm`;
          if (fs.existsSync(shmFile)) {
            fs.unlinkSync(shmFile);
          }
        }
      } catch (error) {
        // 清理失败不应影响测试
        console.warn('Failed to cleanup temp database:', error);
      }
    }
  };
}

/**
 * 创建临时内存数据库（最快的测试选项）
 */
export function createInMemoryDatabase(): TempDatabase {
  return createTempDatabase({ inMemory: true });
}
