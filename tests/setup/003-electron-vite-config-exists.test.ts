import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('T003: electron.vite.config.ts', () => {
  const rootDir = process.cwd();
  const configPath = path.join(rootDir, 'electron.vite.config.ts');

  it('should have electron.vite.config.ts file', () => {
    expect(fs.existsSync(configPath)).toBe(true);
  });

  it('should export valid configuration', () => {
    const content = fs.readFileSync(configPath, 'utf-8');
    expect(content).toContain('defineConfig');
    expect(content).toContain('export default');
  });

  it('should have main process configuration', () => {
    const content = fs.readFileSync(configPath, 'utf-8');
    expect(content).toContain('main:');
    expect(content).toContain('src/main/index.ts');
    expect(content).toContain('out/main');
  });

  it('should have preload configuration', () => {
    const content = fs.readFileSync(configPath, 'utf-8');
    expect(content).toContain('preload:');
    expect(content).toContain('src/preload/index.ts');
    expect(content).toContain('out/preload');
  });

  it('should have renderer configuration', () => {
    const content = fs.readFileSync(configPath, 'utf-8');
    expect(content).toContain('renderer:');
    expect(content).toContain('src/renderer');
    expect(content).toContain('out/renderer');
  });

  it('should have path aliases', () => {
    const content = fs.readFileSync(configPath, 'utf-8');
    expect(content).toContain('@main');
    expect(content).toContain('@preload');
    expect(content).toContain('@renderer');
    expect(content).toContain('@shared');
  });

  it('should externalize electron and native modules', () => {
    const content = fs.readFileSync(configPath, 'utf-8');
    expect(content).toContain("'electron'");
    expect(content).toContain("'better-sqlite3'");
    expect(content).toContain("'electron-log'");
  });
});
