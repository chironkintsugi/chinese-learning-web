import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: { include: ['tests/unit/**/*.test.ts', 'shared/src/**/*.test.ts', 'server/src/**/*.test.ts'], setupFiles: ['tests/unit/setup.ts'], environment: 'node' },
})
