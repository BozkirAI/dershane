import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (
            normalized.includes('/node_modules/react/') ||
            normalized.includes('/node_modules/react-dom/') ||
            normalized.includes('/node_modules/react-router/') ||
            normalized.includes('/node_modules/react-router-dom/') ||
            normalized.includes('/node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (normalized.includes('/src/data/curriculum/grade9/')) {
            return 'grade9-data';
          }
          if (normalized.includes('/src/data/curriculum/grade10/')) {
            return 'grade10-data';
          }
          if (normalized.includes('/src/data/curriculum/grade11/')) {
            return 'grade11-data';
          }
          if (normalized.includes('/src/simulations/')) {
            return 'simulations';
          }
          if (normalized.includes('/src/engines/parametric/')) {
            return 'parametric';
          }
          return undefined;
        },
      },
    },
  },
});
