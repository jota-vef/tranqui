import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // GITHUB PAGES: Si deployás en https://usuario.github.io/proyecto/
  // descomentar y cambiar 'proyecto' por el nombre del repo:
  // base: '/proyecto/',
  //
  // Si deployás en https://usuario.github.io/ (user/org page),
  // dejá base sin configurar (default: /)
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
