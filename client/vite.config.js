import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vite configuration for Render deployment
export default defineConfig({
  plugins: [react()],
  base: '/',
})