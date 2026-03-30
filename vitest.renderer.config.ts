import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    include: [
      'tests/renderer/**/*.{test,spec}.{ts,tsx}',
      'tests/setup/**/*.{test,spec}.ts'
    ],
    exclude: [
      'node_modules',
      'dist',
      'out'
    ],
    setupFiles: [],
    coverage: {
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'tests/',
        '**/*.d.ts'
      ]
    }
  },
  resolve: {
    alias: {
      '@': resolve('src'),
      '@renderer': resolve('src/renderer/src'),
      '@shared': resolve('src/shared'),
      '@tests': resolve('tests')
    }
  }
});
