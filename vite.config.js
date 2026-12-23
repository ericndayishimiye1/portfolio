import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // relative paths, so the built site works on any host or sub-folder
  base: './',
  // single page without client-side routes: missing files should be real 404s
  appType: 'mpa',
  plugins: [react()],
})
