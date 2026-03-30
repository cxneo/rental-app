import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('T004: vitest.config.ts', () => {
  const rootDir = process.cwd();

  it('should have vitest.config.ts file', () => {
    const configPath = path.join(rootDir, 'vitest.config.ts');
    expect(fs.existsSync(configPath)).toBe(true);
  });

  it('should have vitest.renderer.config.ts for renderer tests', () => {
    const configPath = path.join(rootDir, 'vitest.renderer.config.ts');
    expect(fs.existsSync(configPath)).toBe(true);
  });

  it('should have vitest.node.config.ts for main/preload tests', () => {
    const configPath = path.join(rootDir, 'vitest.node.config.ts');
    expect(fs.existsSync(configPath)).toBe(true);
  });

  it('vitest.config.ts should export valid configuration', () => {
    const configPath = path.join(rootDir, 'vitest.config.ts');
    const content = fs.readFileSync(configPath, 'utf-8');
    
    expect(content).toContain('defineConfig');
    expect(content).toContain('export default');
    expect(content).toContain('test:');
    expect(content).toContain('globals:');
  });

  it('vitest.renderer.config.ts should use jsdom environment', () => {
    const configPath = path.join(rootDir, 'vitest.renderer.config.ts');
    const content = fs.readFileSync(configPath, 'utf-8');
    
    expect(content).toContain("environment: 'jsdom'");
    expect(content).toContain('@vitejs/plugin-react');
  });

  it('vitest.node.config.ts should use node environment', () => {
    const configPath = path.join(rootDir, 'vitest.node.config.ts');
    const content = fs.readFileSync(configPath, 'utf-8');
    
    expect(content).toContain("environment: 'node'");
  });

  it('all configs should have path aliases', () => {
    const baseConfig = fs.readFileSync(path.join(rootDir, 'vitest.config.ts'), 'utf-8');
    
    expect(baseConfig).toContain("'@main'");
    expect(baseConfig).toContain("'@preload'");
    expect(baseConfig).toContain("'@renderer'");
    expect(baseConfig).toContain("'@shared'");
  });
});
