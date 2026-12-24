// VS Code often starts processes in "c:\…" while Node resolves modules to "C:\…". Vitest then loads itself twice and
// finds no tests, so start it from the path as the disk spells it.
import { spawnSync } from 'node:child_process'
import { realpathSync } from 'node:fs'
import { join } from 'node:path'

const cwd = realpathSync.native(process.cwd())
const { status } = spawnSync(process.execPath, [join(cwd, 'node_modules/vitest/vitest.mjs'), 'run', ...process.argv.slice(2)], { cwd, stdio: 'inherit' })
process.exit(status ?? 1)
