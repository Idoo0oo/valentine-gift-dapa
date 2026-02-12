import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    host: true
  },
  build: {
    // Minifikasi CSS dan JS yang agresif
    cssCodeSplit: true,
    minify: 'esbuild', 
    rollupOptions: {
      output: {
        // Memisahkan vendor (library) dari kode aplikasi
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-animation': ['framer-motion', 'canvas-confetti'],
          'vendor-icons': ['lucide-react']
        }
      }
    }
  }
})