import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    dedupe: ['react', 'react-dom']
  },
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/health': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/mrms': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
});

