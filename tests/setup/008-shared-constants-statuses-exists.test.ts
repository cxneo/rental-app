import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('T008: shared/constants/statuses.ts', () => {
  const rootDir = process.cwd();
  const constantsDir = path.join(rootDir, 'src', 'shared', 'constants');
  const filePath = path.join(constantsDir, 'statuses.ts');

  it('should have src/shared/constants directory', () => {
    expect(fs.existsSync(constantsDir)).toBe(true);
  });

  it('should have statuses.ts file', () => {
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it('should define AssetStatus enum', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export enum AssetStatus');
    expect(content).toContain('AVAILABLE');
    expect(content).toContain('RENTED');
    expect(content).toContain('UNDER_MAINTENANCE');
  });

  it('should define OrderStatus enum', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export enum OrderStatus');
    expect(content).toContain('PENDING');
    expect(content).toContain('CONFIRMED');
    expect(content).toContain('RENTING');
  });

  it('should define MaintenanceStatus enum', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export enum MaintenanceStatus');
    expect(content).toContain('PENDING');
    expect(content).toContain('IN_PROGRESS');
    expect(content).toContain('COMPLETED');
  });

  it('should define helper functions for status labels', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export function getAssetStatusLabel');
    expect(content).toContain('export function getOrderStatusLabel');
    expect(content).toContain('export function getMaintenanceStatusLabel');
  });
});
