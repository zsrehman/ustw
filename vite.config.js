import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Single static build, no server/backend required.
// Deploy the contents of /dist to any static host (Netlify, Vercel, S3, GitHub Pages, etc).
export default defineConfig({
  plugins: [react()],
})
