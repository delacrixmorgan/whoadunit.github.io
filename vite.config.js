import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from './prerender.js'
import { BASE } from './src/site/config.js'

export default defineConfig({
  appType: 'mpa', // Every page has its own file, so a wrong address isn't sent to the homepage
  plugins: [
    react(),
    prerender(),
  ],
  base: BASE,
})
