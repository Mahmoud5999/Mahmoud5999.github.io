import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // './' = relative paths عشان الموقع يشتغل في أي subfolder
  // (GitHub Pages: username.github.io/repo-name/) وأي مكان تاني بدون ما نغيّر أي حاجة.
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});