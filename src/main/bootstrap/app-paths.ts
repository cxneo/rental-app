import { app } from 'electron';
import path from 'node:path';

export function getAppDataDir(): string {
  return app.getPath('userData');
}

export function getDbPath(): string {
  return path.join(getAppDataDir(), 'rental-app.sqlite3');
}

export function getLogsDir(): string {
  return path.join(getAppDataDir(), 'logs');
}

export function getExportsDir(): string {
  return path.join(getAppDataDir(), 'exports');
}

export function getImagesDir(): string {
  return path.join(getAppDataDir(), 'images');
}
