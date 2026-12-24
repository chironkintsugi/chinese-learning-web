import swc from 'unplugin-swc'
import { defineConfig } from 'vitest/config'

// API tests over HTTP against a real database. Pure functions are tested by "npm test" in the project root.
export default defineConfig({
  plugins: [swc.vite({ module: { type: 'es6' } })], // Nest needs the decorator metadata that only SWC writes
  test: { include: ['test/**/*.test.ts'], globalSetup: ['test/setup.ts'], environment: 'node', fileParallelism: false },
})
