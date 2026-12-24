import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** plugin-react coi bộ JSX là thư viện và đóng gói sẵn; bộ của mình nằm trong src nên phải bỏ ra để sửa bản dịch là thấy ngay. */
const liveI18n: Plugin = {
  name: 'live-i18n',
  configResolved(config) {
    const all = [config.optimizeDeps, ...Object.values(config.environments).map((e) => e.optimizeDeps)]
    for (const o of all) o.include = o.include?.filter((id) => !id.startsWith('@i18n'))
  },
}

export default defineConfig({
  // JSX đi qua src/i18n để dịch giao diện, xem src/i18n/index.ts
  plugins: [react({ jsxImportSource: '@i18n' }), liveI18n],
  resolve: { alias: { '@i18n': fileURLToPath(new URL('./src/i18n', import.meta.url)) } },
  optimizeDeps: { include: ['react/jsx-runtime', 'react/jsx-dev-runtime'], exclude: ['@i18n/jsx-runtime', '@i18n/jsx-dev-runtime'] },
})
