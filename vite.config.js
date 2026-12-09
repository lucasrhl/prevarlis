import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // /api redirige vers localhost pour le developpement local, mais en production, le serveur est le même que l'application front-end
  server: { proxy: { "/api": "http://localhost:3001" } },
})
