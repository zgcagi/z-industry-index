import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Supports both GitHub Pages sub-path (e.g. VITE_BASE_PATH=/z-industry-index/)
// and domestic custom root domain (VITE_BASE_PATH=/) without code changes.
const basePath = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base: basePath,
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        or: resolve(__dirname, 'or/index.html'),
        leaderboard: resolve(__dirname, 'leaderboard/index.html'),
        tasks: resolve(__dirname, 'tasks/index.html'),
        participate: resolve(__dirname, 'participate/index.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
});
