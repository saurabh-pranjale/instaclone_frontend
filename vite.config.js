import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'https://instaclone-5481.onrender.com',
      '/uploads': 'https://instaclone-5481.onrender.com',
    }
  }
})
