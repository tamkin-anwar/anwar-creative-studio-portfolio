import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { latestNews } from './vite.news.ts'

// Build-time server bundle for prerendering; never deployed.
export default defineConfig({
  plugins: [react(), latestNews()],
  publicDir: false,
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
  },
})
