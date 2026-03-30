import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('T007: shared/types/common.ts', () => {
  const rootDir = process.cwd();
  const typesDir = path.join(rootDir, 'src', 'shared', 'types');
  const filePath = path.join(typesDir, 'common.ts');

  it('should have src/shared/types directory', () => {
    expect(fs.existsSync(typesDir)).toBe(true);
  });

  it('should have common.ts file', () => {
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it('should export EntityId type', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export type EntityId');
  });

  it('should export ISODate type', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export type ISODate');
  });

  it('should export ISODateTime type', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export type ISODateTime');
  });

  it('should export CurrencyFen type', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export type CurrencyFen');
  });

  it('should export AppErrorCode type', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export type AppErrorCode');
  });

  it('should export AppResult interface', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export interface AppResult');
  });

  it('should export PaginationQuery interface', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export interface PaginationQuery');
  });

  it('should export PaginatedResult interface', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export interface PaginatedResult');
  });

  it('should export helper functions', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export function createSuccessResult');
    expect(content).toContain('export function createErrorResult');
  });
});
