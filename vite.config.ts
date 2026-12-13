import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // when using `npm run dev`, send /api requests to the Express server (`npm run server`).
    proxy: { '/api': 'http://localhost:3000' },
  },
})
