import { readdirSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname } from 'node:path'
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

const FONT = /(cn-fontsource-975-maru-sc-(regular|bold))[\\/]font\.css/
/** Both packages of the font for Chinese use one name and do not say how bold they are. */
const hanziFont: Plugin = {
  name: 'hanzi-font',
  enforce: 'pre',
  transform(code, id) {
    const weight = id.match(FONT)?.[2]
    if (!weight) return
    const css = code.replaceAll("src: local('975Maru SC'), ", `font-weight: ${weight === 'bold' ? 700 : 400};font-display: swap;src: `)
    // The dev server would look for each of 600 files and answer nothing else for seconds. It leaves addresses with # alone
    return this.environment.mode === 'dev' ? css.replaceAll("url('", "url('#font/") : css
  },
}
/** Puts in the addresses that hanziFont kept from the dev server. */
const hanziFontFiles: Plugin = {
  name: 'hanzi-font-files',
  apply: 'serve',
  enforce: 'post',
  transform(code, id) {
    const name = id.match(FONT)?.[1]
    if (name) return code.replaceAll('#font/', `/node_modules/${name}/`)
  },
}

const STROKES = dirname(createRequire(import.meta.url).resolve('hanzi-writer-data'))
/** Characters with strokes by group: 32 neighbors in Unicode share a file, because thousands of tiny ones make a build slow. */
const strokeGroups = () => Map.groupBy(readdirSync(STROKES).flatMap((f) => f.match(/^(.)\.json$/u)?.[1] ?? []), (c) => (c.codePointAt(0)! >> 5).toString(16))
const strokesOf = async (chars: string[]) =>
  `{${(await Promise.all(chars.map(async (c) => `"${c}":${await readFile(`${STROKES}/${c}.json`, 'utf8')}`))).join()}}`

/** The order and shapes of strokes, asked for by src/strokes.ts: those of 爱 (7231) are in /strokes/391.json. */
const strokes: Plugin = {
  name: 'strokes',
  configureServer(server) {
    const groups = strokeGroups()
    server.middlewares.use('/strokes', async (req, res) => {
      const chars = groups.get(req.url?.match(/^\/(\w+)\.json$/)?.[1] ?? '')
      res.statusCode = chars ? 200 : 404
      res.setHeader('Content-Type', 'application/json')
      res.end(chars && await strokesOf(chars))
    })
  },
  async generateBundle() {
    // One group after the other: Windows refuses thousands of open files
    for (const [group, chars] of strokeGroups()) this.emitFile({ type: 'asset', fileName: `strokes/${group}.json`, source: await strokesOf(chars) })
  },
}

const CMAPS = `${dirname(createRequire(import.meta.url).resolve('pdfjs-dist/package.json'))}/cmaps`
/** Which code stands for which Chinese character, asked for by src/admin/pdf.ts: older PDFs only name such a map. The license goes with them. */
const characterMaps: Plugin = {
  name: 'character-maps',
  configureServer(server) {
    const names = new Set(readdirSync(CMAPS))
    server.middlewares.use('/cmaps', async (req, res) => {
      const name = req.url?.match(/^\/([\w-]+(?:\.bcmap)?)$/)?.[1] ?? ''
      res.statusCode = names.has(name) ? 200 : 404
      res.setHeader('Content-Type', 'application/octet-stream')
      res.end(names.has(name) ? await readFile(`${CMAPS}/${name}`) : undefined)
    })
  },
  async generateBundle() {
    for (const name of readdirSync(CMAPS)) this.emitFile({ type: 'asset', fileName: `cmaps/${name}`, source: await readFile(`${CMAPS}/${name}`) })
  },
}

export default defineConfig({
  cacheDir: process.env.VITE_CACHE_DIR, // unset: the default, node_modules/.vite
  // Same origin as in production, so the session cookie works and no CORS is needed. The server compares Origin with
  // Host, so Host must stay as the browser sent it; Vite would change it if only the address were given here.
  // Off in browser tests: what a page sends while it closes must not reach a server that happens to run
  server: { proxy: process.env.API_PROXY === 'off' ? undefined : { '/api': { target: 'http://127.0.0.1:3000', changeOrigin: false } } },
  // JSX goes through src/i18n to translate the interface, see src/i18n/index.ts
  plugins: [react({ jsxImportSource: '@i18n' }), liveI18n, hanziFont, hanziFontFiles, strokes, characterMaps],
  // Pieces of the font stay files, or the stylesheet would carry those that nobody needs
  build: { assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined) },
  resolve: { alias: { '@i18n': fileURLToPath(new URL('./src/i18n', import.meta.url)) } },
  // zod is used only by the linked package shared/, where Vite would find it late and reload the page
  optimizeDeps: { include: ['react/jsx-runtime', 'react/jsx-dev-runtime', 'zod'], exclude: ['@i18n/jsx-runtime', '@i18n/jsx-dev-runtime'] },
})
