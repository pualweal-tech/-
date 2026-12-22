import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'app-directory-index',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url) req.url = req.url.replace(/^\/app\/(?=\?|$)/, '/app/index.html');
          next();
        });
      },
    },
  ],
  // docs/ holds a separate production build for GitHub Pages.
  optimizeDeps: { entries: ['index.html'] },
  server: { host: '127.0.0.1', port: 4180, strictPort: true, open: false },
  preview: { host: '127.0.0.1', port: 4180, strictPort: true },
});
