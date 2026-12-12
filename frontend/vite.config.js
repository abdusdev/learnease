import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Keep the routing framework cacheable after enabling quiz navigation guards.
        manualChunks: { framework: ['react', 'react-dom', 'react-router-dom'] },
      },
    },
  },
})
