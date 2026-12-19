import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitest/config'

// Test-only plugin: allows importing `.sql` files as text (wrangler/esbuild does this natively).
const sqlText = {
  name: 'sql-text',
  enforce: 'pre' as const,
  load(id: string) {
    const file = id.split('?')[0]
    if (file.endsWith('.sql')) return `export default ${JSON.stringify(readFileSync(file, 'utf8'))}`
    return null
  },
}

export default defineConfig({
  plugins: [sqlText],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    testTimeout: 30000,
  },
})
