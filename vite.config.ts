import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    // Esto permite que el túnel de Cloudflare entre sin bloqueos
    allowedHosts: true
  }
})
