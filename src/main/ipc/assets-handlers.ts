import { ipcMain, type IpcMainInvokeEvent } from 'electron';
import Database from 'better-sqlite3';
import { ASSET_CHANNELS } from '@shared/ipc/channels';
import type { AvailabilityQuery } from '@shared/types/assets';
import type { AppResult } from '@shared/types/common';
import { AssetRepository } from '../db/repositories/asset-repository';
import { AssetService } from '../services/asset-service';

type SqliteDatabase = InstanceType<typeof Database>;

export function registerAssetHandlers(db: SqliteDatabase): void {
  const repository = new AssetRepository(db);
  const assetService = new AssetService(repository);

  ipcMain.handle(ASSET_CHANNELS.LIST_PRODUCTS, async (_event: IpcMainInvokeEvent): Promise<AppResult<unknown>> => {
    return assetService.listProducts();
  });

  ipcMain.handle(ASSET_CHANNELS.LIST_AVAILABLE_UNITS, async (_event: IpcMainInvokeEvent, args: AvailabilityQuery): Promise<AppResult<unknown>> => {
    return assetService.listAvailableUnits(args);
  });

  ipcMain.handle(ASSET_CHANNELS.GET_ASSET_DETAIL, async (_event: IpcMainInvokeEvent, unitId: string): Promise<AppResult<unknown>> => {
    return assetService.getAssetDetail(unitId);
  });
}
