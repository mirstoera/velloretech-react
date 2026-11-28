import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Two HTML entries keep the original URLs (index.html and enquiry.html) working as-is.
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: { port: 3000, open: true },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        enquiry: resolve(__dirname, 'enquiry.html'),
      },
    },
  },
});
