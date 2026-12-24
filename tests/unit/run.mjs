// VS Code often starts processes in "c:\…" while Node resolves modules to "C:\…". Vitest then loads itself twice and
// finds no tests, so start it from the path as the disk spells it. Also used by server/.
import { spawnSync } from 'node:child_process'
import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const cwd = realpathSync.native(process.cwd())
const vitest = realpathSync.native(fileURLToPath(new URL('../../node_modules/vitest/vitest.mjs', import.meta.url)))
const { status } = spawnSync(process.execPath, [vitest, 'run', ...process.argv.slice(2)], { cwd, stdio: 'inherit' })
process.exit(status ?? 1)
