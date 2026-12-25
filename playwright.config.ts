import { defineConfig, devices } from '@playwright/test'

// Own port, so tests never touch a dev server you already have open
const PORT = 5199

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 3,
  retries: process.env.CI ? 1 : 0,
  forbidOnly: !!process.env.CI,
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    channel: 'chrome', // the installed Chrome; no browser download needed
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 1536, height: 730 },
    permissions: ['microphone'],
    launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npx vite --port ${PORT} --strictPort`, url: `http://localhost:${PORT}`, reuseExistingServer: false,
    // Own cache: sharing it with an open dev server makes each rebuild the other's, and the first tests time out
    env: { VITE_CACHE_DIR: 'node_modules/.vite-e2e', API_PROXY: 'off' },
  },
})
