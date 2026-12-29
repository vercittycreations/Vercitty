import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The same year goes into the browser and prerender builds, so their HTML matches
process.env.VITE_BUILD_YEAR = String(new Date().getFullYear());

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // public/ belongs to the browser build only
  build: { copyPublicDir: !isSsrBuild },
}));
