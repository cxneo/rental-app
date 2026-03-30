import { app } from 'electron';

import { createWindow } from './bootstrap/create-window';
import { logger } from './logging/logger';
import { createDatabaseConnection } from './db/sqlite';
import { runMigrations } from './db/run-migrations';
import { PreferencesStore } from './storage/preferences-store';

let mainWindow: Awaited<ReturnType<typeof createWindow>> | null = null;

export async function main(): Promise<void> {
  await app.whenReady();

  const preferencesStore = new PreferencesStore();
  preferencesStore.load();

  const database = createDatabaseConnection(app.getPath('userData') + '/rental-app.sqlite3');

  try {
    runMigrations(database);
    mainWindow = await createWindow();
    logger.info('Application window created');
  } catch (error) {
    logger.error('Failed to start application', error);
    throw error;
  }

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });

  app.on('activate', async () => {
    if (mainWindow === null) {
      mainWindow = await createWindow();
    }
  });
}

void main();
