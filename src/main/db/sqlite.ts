import Database from 'better-sqlite3';

export function createDatabaseConnection(dbPath: string): Database.Database {
  let database: Database.Database | undefined;

  try {
    database = new Database(dbPath);
    database.pragma('foreign_keys = ON');
    database.pragma('journal_mode = WAL');
    return database;
  } catch (error) {
    if (database) {
      database.close();
    }

    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to create SQLite database connection at ${dbPath}: ${message}`);
  }
}
