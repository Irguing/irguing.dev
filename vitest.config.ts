import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.ts'],
    // The on-disk module cache kept a stale import resolution (a .json sibling of a
    // not-yet-created .ts) after a red TDD run. The suite is small, so skip it.
    fsModuleCache: false,
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
