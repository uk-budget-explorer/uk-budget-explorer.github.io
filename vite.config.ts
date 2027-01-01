import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: [
        'index.html',
        'national-debt/index.html',
        'yearly-splits/index.html',
        'per-person/index.html',
        'g20-comparison/index.html',
        'public-spending/index.html',
        'tax-receipts/index.html',
        'chancellor-simulator/index.html',
        'historical-trends/index.html'
      ]
    }
  },
  server: {
    port: 5173,
    open: false
  }
});

