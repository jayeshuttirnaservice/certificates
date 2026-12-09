import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createMailMiddleware } from './server/mailMiddleware.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'nodemailer-api',
        configureServer(server) {
          server.middlewares.use(createMailMiddleware(env))
        },
        configurePreviewServer(server) {
          server.middlewares.use(createMailMiddleware(env))
        },
      },
    ],
  }
})
