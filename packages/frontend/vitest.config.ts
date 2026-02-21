import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@/': path.resolve(__dirname, 'src') + '/',
      '@artemis/shared': path.resolve(__dirname, '../shared/src'),
    },
  },
  test: {
    globals: false,
    environment: 'node',
  },
});
