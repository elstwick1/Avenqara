import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Builds the React SPA into dist/client. The Worker (src/server) is bundled by wrangler.
export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  build: {
    outDir: 'dist/client',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: 'index.html',
    },
  },
  server: { port: 5173 },
})
