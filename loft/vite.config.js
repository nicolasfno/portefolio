import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  publicDir: 'public',
  server: {
    port: 5173,
    host: '127.0.0.1',
    fs: { allow: ['..'] }
  },
  build: {
    outDir: '../room',
    emptyOutDir: true,
    assetsInlineLimit: 0
  }
});
