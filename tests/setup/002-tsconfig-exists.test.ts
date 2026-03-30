import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('T002: tsconfig.json 系列文件', () => {
  const rootDir = process.cwd();

  it('should have tsconfig.json file', () => {
    const configPath = path.join(rootDir, 'tsconfig.json');
    expect(fs.existsSync(configPath)).toBe(true);
  });

  it('should have tsconfig.node.json file', () => {
    const configPath = path.join(rootDir, 'tsconfig.node.json');
    expect(fs.existsSync(configPath)).toBe(true);
  });

  it('should have tsconfig.web.json file', () => {
    const configPath = path.join(rootDir, 'tsconfig.web.json');
    expect(fs.existsSync(configPath)).toBe(true);
  });

  it('tsconfig.json should have correct compiler options', () => {
    const configPath = path.join(rootDir, 'tsconfig.json');
    const content = fs.readFileSync(configPath, 'utf-8');
    const config = JSON.parse(content);

    expect(config.compilerOptions).toBeDefined();
    expect(config.compilerOptions.target).toBe('ES2022');
    expect(config.compilerOptions.module).toBe('ESNext');
    expect(config.compilerOptions.strict).toBe(true);
    expect(config.compilerOptions.jsx).toBe('react-jsx');
  });

  it('tsconfig.json should have correct path aliases', () => {
    const configPath = path.join(rootDir, 'tsconfig.json');
    const content = fs.readFileSync(configPath, 'utf-8');
    const config = JSON.parse(content);

    expect(config.compilerOptions.paths).toBeDefined();
    expect(config.compilerOptions.paths['@/*']).toBeDefined();
    expect(config.compilerOptions.paths['@main/*']).toBeDefined();
    expect(config.compilerOptions.paths['@preload/*']).toBeDefined();
    expect(config.compilerOptions.paths['@renderer/*']).toBeDefined();
    expect(config.compilerOptions.paths['@shared/*']).toBeDefined();
  });

  it('tsconfig.node.json should have correct include patterns', () => {
    const configPath = path.join(rootDir, 'tsconfig.node.json');
    const content = fs.readFileSync(configPath, 'utf-8');
    const config = JSON.parse(content);

    expect(config.include).toBeDefined();
    expect(config.include).toContain('electron.vite.config.ts');
    expect(config.include).toContain('vitest.config.ts');
  });

  it('tsconfig.web.json should have correct include patterns', () => {
    const configPath = path.join(rootDir, 'tsconfig.web.json');
    const content = fs.readFileSync(configPath, 'utf-8');
    const config = JSON.parse(content);

    expect(config.include).toBeDefined();
    expect(config.include).toContain('src/renderer/src/**/*');
    expect(config.include).toContain('src/shared/**/*');
  });
});
