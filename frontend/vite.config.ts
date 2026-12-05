import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The FastAPI backend will run on :8000. In dev, /api/* is proxied there
// so the form works without CORS setup.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
})
