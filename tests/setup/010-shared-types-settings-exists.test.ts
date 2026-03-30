import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('T010: shared/types/settings.ts', () => {
  const rootDir = process.cwd();
  const typesDir = path.join(rootDir, 'src', 'shared', 'types');
  const filePath = path.join(typesDir, 'settings.ts');

  it('should have src/shared/types directory', () => {
    expect(fs.existsSync(typesDir)).toBe(true);
  });

  it('should have settings.ts file', () => {
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it('should export LocaleCode type', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export type LocaleCode');
  });

  it('should export AppTheme type', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export type AppTheme');
  });

  it('should export AppPreferences interface', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export interface AppPreferences');
    expect(content).toContain('locale:');
    expect(content).toContain('theme:');
    expect(content).toContain('windowState?');
  });

  it('should export DEFAULT_PREFERENCES constant', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export const DEFAULT_PREFERENCES');
  });

  it('should export AppInfo interface', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export interface AppInfo');
    expect(content).toContain('name:');
    expect(content).toContain('version:');
  });

  it('should export result interfaces', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export interface PreferencesReadResult');
    expect(content).toContain('export interface PreferencesWriteResult');
  });

  it('should export helper functions', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export function mergePreferences');
    expect(content).toContain('export function isValidLocale');
    expect(content).toContain('export function isValidTheme');
  });
});
