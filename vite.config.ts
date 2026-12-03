import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build also works from a sub-path (e.g. a static host or preview).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 0, target: 'es2020' },
});
