// Stop hook: when code has changed, Claude may only finish once types, lint and unit tests pass.
// Exit code 2 sends stderr back to Claude. Browser tests are too slow for this and are left to the verify skill.
import { exec, execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../..', import.meta.url))
const MAX = 3000 // characters kept per failing command

let input = {}
try {
  input = JSON.parse(readFileSync(0, 'utf8'))
} catch {}
// Already sent back once: let Claude stop and report instead of looping
if (input.stop_hook_active || !existsSync(`${root}/node_modules`)) process.exit(0)

let status = ''
try {
  status = execFileSync('git', ['status', '--porcelain', '-uall'], { cwd: root, encoding: 'utf8' })
} catch {
  process.exit(0) // not a git repository
}
// Documents count too: the unit tests check the paths they mention
if (!/\.(tsx?|mjs|md)"?$/m.test(status)) process.exit(0)

const run = (command) => new Promise((done) => {
  exec(command, { cwd: root, maxBuffer: 1 << 26, env: { ...process.env, NO_COLOR: '1' } }, (error, out, err) => {
    done(error ? `$ ${command}\n${`${out}\n${err}`.trim().slice(0, MAX)}` : '')
  })
})
const failed = (await Promise.all(['npm run -s typecheck', 'npm run -s lint', 'npm test --silent'].map(run))).filter(Boolean)
if (failed.length) {
  console.error(`The project check failed. Fix what your changes caused. If an error was there before, leave it and tell the user.\n\n${failed.join('\n\n')}`)
  process.exit(2)
}
