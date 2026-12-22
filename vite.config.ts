import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves a project site under /<repository-name>/.
// Override with BASE_PATH (for example "/" for a custom domain).
const base = process.env.BASE_PATH ?? '/zensimulations/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: { target: 'es2022', sourcemap: false },
});
