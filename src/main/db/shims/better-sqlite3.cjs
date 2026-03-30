const { DatabaseSync } = require('node:sqlite');

function normalizePragmaName(statement) {
  return statement.replace(/\s*=.*$/, '').trim();
}

class Database {
  constructor(filename) {
    this.database = new DatabaseSync(filename);
  }

  close() {
    this.database.close();
  }

  pragma(statement, options = {}) {
    const trimmedStatement = statement.trim().replace(/;$/, '');

    if (trimmedStatement.includes('=')) {
      this.database.exec(`PRAGMA ${trimmedStatement}`);

      if (options.simple) {
        const pragmaName = normalizePragmaName(trimmedStatement);
        const row = this.database.prepare(`PRAGMA ${pragmaName}`).get();
        return row ? Object.values(row)[0] : undefined;
      }

      return [];
    }

    const row = this.database.prepare(`PRAGMA ${trimmedStatement}`).get();

    if (!row) {
      return options.simple ? undefined : [];
    }

    return options.simple ? Object.values(row)[0] : [row];
  }
}

module.exports = Database;
module.exports.default = Database;
