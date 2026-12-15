import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { latestNews } from './vite.news.ts'

const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), latestNews()],
  build: {
    rollupOptions: {
      input: {
        main: resolvePath('./index.html'),
        colophon: resolvePath('./colophon/index.html'),
        about: resolvePath('./about/index.html'),
        contact: resolvePath('./contact/index.html'),
        privacy: resolvePath('./privacy/index.html'),
        terms: resolvePath('./terms/index.html'),
        journal: resolvePath('./journal/index.html'),
        press: resolvePath('./press/index.html'),
        experiments: resolvePath('./experiments/index.html'),
        notFound: resolvePath('./404.html'),
      },
    },
  },
})
