import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('T006: render-with-router.tsx', () => {
  const rootDir = process.cwd();
  const supportDir = path.join(rootDir, 'tests', 'support');
  const filePath = path.join(supportDir, 'render-with-router.tsx');

  it('should have tests/support directory', () => {
    expect(fs.existsSync(supportDir)).toBe(true);
  });

  it('should have render-with-router.tsx file', () => {
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it('should export renderWithRouter function', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export function renderWithRouter');
  });

  it('should export renderWithRoutes function', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export function renderWithRoutes');
  });

  it('should import from @testing-library/react', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('@testing-library/react');
  });

  it('should import from react-router-dom', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('react-router-dom');
  });

  it('should import from react-i18next', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('react-i18next');
  });

  it('should export RTL utilities', () => {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain('export { screen');
    expect(content).toContain('fireEvent');
    expect(content).toContain('userEvent');
  });
});
