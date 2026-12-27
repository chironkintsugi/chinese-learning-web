// Stop hook: when code has changed, Claude may only finish once types, lint and unit tests pass.
// Exit code 2 sends stderr back to Claude. Browser tests are too slow for this and are left to the verify skill.
import { exec, execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../..', import.meta.url))
const MAX = 3000 // characters kept per failing command

let input = {}
try {
  input = JSON.parse(readFileSync(0, 'utf8'))
} catch {}
// Already sent back once: let Claude stop and report instead of looping
if (input.stop_hook_active || !existsSync(`${root}/node_modules`)) process.exit(0)

const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 })
let changed = []
let head = ''
try {
  changed = git('status', '--porcelain', '-uall', '-z', '--no-renames').split('\0').filter(Boolean)
  head = git('rev-parse', 'HEAD')
} catch {
  process.exit(0) // not a git repository
}
// Documents count too: the unit tests check the paths they mention
if (!changed.some((line) => /\.(tsx?|mjs|md)$/.test(line))) process.exit(0)

// The state that passed last time needs no second check. Taken before the run, so an edit during it counts as new
const hash = createHash('sha256').update(head)
for (const line of changed) {
  const file = `${root}/${line.slice(3)}`
  hash.update(`\0${line}\0`).update(existsSync(file) ? readFileSync(file) : '')
}
const state = hash.digest('hex')
const cache = `${root}/node_modules/.cache/stop-hook`
if (existsSync(cache) && readFileSync(cache, 'utf8') === state) process.exit(0)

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
mkdirSync(`${root}/node_modules/.cache`, { recursive: true })
writeFileSync(cache, state)
