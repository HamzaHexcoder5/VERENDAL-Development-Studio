import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The front end talks to the Express API on /api. In development Vite proxies it,
// so the page runs on 5173 while the API runs on 5000.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Keep the template's inline CSS byte-for-byte: minification is not worth
    // even a theoretical risk of touching the design.
    cssMinify: false,
  },
});
