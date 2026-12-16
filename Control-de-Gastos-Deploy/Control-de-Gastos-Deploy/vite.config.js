import { defineConfig } from 'vite';

export default defineConfig({
  // Rutas relativas para publicar en GitHub Pages (subruta del repositorio).
  base: './',
  test: {
    environment: 'jsdom',
  },
});
