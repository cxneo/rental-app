import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('T009: shared/ipc/channels.ts', () => {
  const rootDir = process.cwd();
  const ipcDir = path.join(rootDir, 'src', 'shared', 'ipc');
  const filePath = path.join(ipcDir, 'channels.ts');

  it('should have src/shared/ipc directory', () => {
    expect(fs.existsSync(ipcDir)).toBe(true);
  });

  it('should have channels.ts file', () => {
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it('should define ASSET_CHANNELS', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('ASSET_CHANNELS');
    expect(content).toContain("'assets:");
  });

  it('should define CUSTOMER_CHANNELS', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('CUSTOMER_CHANNELS');
    expect(content).toContain("'customers:");
  });

  it('should define ORDER_CHANNELS', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('ORDER_CHANNELS');
    expect(content).toContain("'orders:");
  });

  it('should define MAINTENANCE_CHANNELS', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('MAINTENANCE_CHANNELS');
    expect(content).toContain("'maintenance:");
  });

  it('should define CONTRACT_CHANNELS', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('CONTRACT_CHANNELS');
    expect(content).toContain("'contracts:");
  });

  it('should define DASHBOARD_CHANNELS', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('DASHBOARD_CHANNELS');
    expect(content).toContain("'dashboard:");
  });

  it('should define SETTINGS_CHANNELS', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('SETTINGS_CHANNELS');
    expect(content).toContain("'settings:");
  });

  it('should export IPC_CHANNELS aggregate', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('IPC_CHANNELS');
    expect(content).toContain('ASSETS:');
    expect(content).toContain('CUSTOMERS:');
    expect(content).toContain('ORDERS:');
  });

  it('should export channel type definitions', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export type AssetChannel');
    expect(content).toContain('export type CustomerChannel');
    expect(content).toContain('export type OrderChannel');
    expect(content).toContain('export type IpcChannel');
  });
});
