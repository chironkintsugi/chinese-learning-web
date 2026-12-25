import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** plugin-react treats the JSX runtime as a library and pre-bundles it; ours lives in src, so exclude it to see translation edits right away. */
const liveI18n: Plugin = {
  name: 'live-i18n',
  configResolved(config) {
    const all = [config.optimizeDeps, ...Object.values(config.environments).map((e) => e.optimizeDeps)]
    for (const o of all) o.include = o.include?.filter((id) => !id.startsWith('@i18n'))
  },
}

export default defineConfig({
  cacheDir: process.env.VITE_CACHE_DIR, // unset: the default, node_modules/.vite
  // Same origin as in production, so the session cookie works and no CORS is needed. The server compares Origin with
  // Host, so Host must stay as the browser sent it; Vite would change it if only the address were given here.
  // Off in browser tests: what a page sends while it closes must not reach a server that happens to run
  server: { proxy: process.env.API_PROXY === 'off' ? undefined : { '/api': { target: 'http://127.0.0.1:3000', changeOrigin: false } } },
  // JSX goes through src/i18n to translate the interface, see src/i18n/index.ts
  plugins: [react({ jsxImportSource: '@i18n' }), liveI18n],
  resolve: { alias: { '@i18n': fileURLToPath(new URL('./src/i18n', import.meta.url)) } },
  // zod is used only by the linked package shared/, where Vite would find it late and reload the page
  optimizeDeps: { include: ['react/jsx-runtime', 'react/jsx-dev-runtime', 'zod'], exclude: ['@i18n/jsx-runtime', '@i18n/jsx-dev-runtime'] },
})
