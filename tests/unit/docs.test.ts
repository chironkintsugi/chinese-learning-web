import { existsSync, globSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'

// Agents trust these documents, so what they name must exist.
const DOCS = ['CLAUDE.md', 'README.md', ...globSync(['docs/**/*.md', '.claude/**/*.md'])].map((f) => f.replaceAll('\\', '/'))
const read = (f: string) => readFileSync(f, 'utf8')
const all = (text: string, re: RegExp) => [...text.matchAll(re)].map((m) => m[1])
const frontmatter = (text: string) => text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ''
const scripts = Object.keys(JSON.parse(read('package.json')).scripts)

describe.each(DOCS)('%s', (file) => {
  const text = read(file)

  it('names only files that exist', () => {
    // `src/x.ts`; skipped when followed by "(planned)" or when it contains a <placeholder>; .env is private to each computer
    const paths = all(text, /`((?:src|tests|docs|public|server|shared|\.claude)\/[^`\s]*)`(?! \(planned\))/g)
      .filter((p) => !p.includes('<') && p !== 'server/.env')
    expect(paths.filter((p) => !(p.includes('*') ? globSync(p).length : existsSync(p)))).toEqual([])
  })
  it('links to files that exist', () => {
    const links = all(text, /\]\((?!https?:|#)([^)#\s]+)[^)]*\)/g)
    expect(links.filter((l) => !existsSync(join(dirname(file), l)))).toEqual([])
  })
  it('names only npm scripts that exist', () => {
    expect(all(text, /npm run ([\w:-]+)/g).filter((s) => !scripts.includes(s))).toEqual([])
  })
})

it('rule paths match files', () => {
  const dead = globSync('.claude/rules/*.md').flatMap((f) => all(frontmatter(read(f)), /- "([^"]+)"/g))
    .filter((p) => !globSync(p, { exclude: ['**/node_modules/**'] }).length)
  expect(dead).toEqual([])
})

it('skills and agents have a name and a description', () => {
  const skills = globSync('.claude/skills/*/SKILL.md').map((f) => [f, dirname(f).split(/[\\/]/).at(-1)])
  const agents = globSync('.claude/agents/*.md').map((f) => [f, f.split(/[\\/]/).at(-1)!.replace('.md', '')])
  for (const [file, name] of [...skills, ...agents]) {
    const head = frontmatter(read(file!))
    expect(head).toMatch(new RegExp(`^name: ${name}$`, 'm'))
    const description = head.match(/^description: (.+)$/m)?.[1] ?? ''
    expect(description.length).toBeGreaterThan(20)
    // YAML reads "a: b" inside an unquoted value as a new key
    expect(description).not.toMatch(/: |[<>]| #/)
  }
})

it('CLAUDE.md stays short enough to be followed', () => expect(read('CLAUDE.md').split('\n').length).toBeLessThan(200))

it('every route of the app is covered by the page tests', () => {
  const pages = read('tests/e2e/pages.spec.ts')
  const routes = all(read('src/App.tsx') + read('src/admin/AdminPages.tsx'), /<Route path="(\/[^":*]*)/g).map((r) => r.replace(/(.)\/$/, '$1'))
  expect(routes.filter((r) => !pages.includes(`'${r}`))).toEqual([])
})

it('learners do not load the words for sorting articles', () => {
  // A single value from one of these files would move the words from the admin area to the bundle of everybody
  const heavy = ['articles', 'classify', 'reading'].flatMap((f) => all(read(`shared/src/${f}.ts`), /^export (?:const|function) (\w+)/gm))
  const files = globSync('src/**/*.{ts,tsx}').map((f) => f.replaceAll('\\', '/')).filter((f) => !f.startsWith('src/admin/'))
  const values = files.flatMap((f) => all(read(f), /^import \{([^}]+)\} from '@schinese\/shared'/gm).flatMap((names) => names.split(',').map((n) => n.trim())).filter((n) => heavy.includes(n)).map((n) => `${f}: ${n}`))
  expect(heavy).toContain('sortArticle')
  expect(values).toEqual([])
})
