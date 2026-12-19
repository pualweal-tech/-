import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  // docs/ holds a separate production build for GitHub Pages.
  optimizeDeps: { entries: ['index.html'] },
  server: { host: '127.0.0.1', port: 4180, strictPort: true, open: false },
  preview: { host: '127.0.0.1', port: 4180, strictPort: true },
});
