import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The portfolio is the GitHub Pages user site (mkerney.github.io), served from the root.
// Each extra app is built into dist/<name>/ and served at /<name>/.
export default defineConfig({
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    // In dev, the old site runs on its own server (npm run dev:backup) at /backup.
    proxy: {
      '/backup': {
        target: 'http://127.0.0.1:5174',
        changeOrigin: true,
      },
    },
  },
});
