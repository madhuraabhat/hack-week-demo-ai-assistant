import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import apiPlugin from './vite-plugin-api.js';

export default defineConfig({
  plugins: [react(), apiPlugin()],
  root: './src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    open: true,
  },
  envPrefix: 'VITE_',
});
