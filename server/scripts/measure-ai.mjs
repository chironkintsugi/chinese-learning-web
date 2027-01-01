// Asks Claude for the topic of every passage in tests/data/passages/check.txt and says how often it is right and what
// that costs. Real requests, a few cents at most; they do not count towards the budget in the admin area.
// Usage: npm run measure-ai
// The key is ANTHROPIC_API_KEY, which comes from server/.env unless it is set already.
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { classify, CLASSIFIER, topicWords } from '@schinese/shared'

const AT_ONCE = 4
const envFile = fileURLToPath(new URL('../.env', import.meta.url))
if (!process.env.ANTHROPIC_API_KEY && existsSync(envFile)) process.loadEnvFile(envFile)
if (!process.env.ANTHROPIC_API_KEY) {
  console.error('ANTHROPIC_API_KEY is missing. README.md says where it comes from.')
  process.exit(1)
}

// Built by "npm run measure-ai", so that exactly what the server asks is measured
const { Claude, MODEL } = await import('../dist/admin/claude.js')
const { topicQuestion } = await import('../dist/admin/questions.js')
const claude = new Claude(process.env)
if (process.env.ANTHROPIC_BASE_URL) claude.baseURL = process.env.ANTHROPIC_BASE_URL

const NOTHING = { topics: [], words: [], classifier: {} }
const words = topicWords(NOTHING)
const passages = readFileSync(new URL('../../tests/data/passages/check.txt', import.meta.url), 'utf8').trim().split(/(?:\r?\n){2}/).map((block) => {
  const [slug, title, ...text] = block.split(/\r?\n/)
  return { slug: slug.slice(2), title, text: text.join('\n') }
})

const results = new Array(passages.length)
const queue = [...passages.keys()]
const start = Date.now()
await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  for (let i = queue.shift(); i !== undefined; i = queue.shift()) {
    const p = passages[i]
    const answer = await claude.ask(topicQuestion({ title: p.title, sentences: [{ hanzi: p.text }] }, NOTHING))
    const { certain, suggestions } = classify(p, words, CLASSIFIER)
    results[i] = { ...p, answer, rules: certain ? suggestions[0].slug : null, ai: answer.result === 'ok' ? answer.value.topic : null }
  }
}))

const share = (some, all) => `${some.length} of ${all.length}${all.length ? ` (${Math.round((some.length / all.length) * 100)}%)` : ''}`
const right = (of) => (r) => of(r) === r.slug
const unsure = results.filter((r) => !r.rules)
const sum = (key) => results.reduce((n, r) => n + (r.answer[key] ?? 0), 0)
console.log(`${MODEL}, ${passages.length} passages, ${Math.round((Date.now() - start) / 1000)} seconds`)
console.log(`AI alone is right for            ${share(results.filter(right((r) => r.ai)), results)}`)
console.log(`AI where the rules are unsure    ${share(unsure.filter(right((r) => r.ai)), unsure)}`)
console.log(`Rules first, then AI             ${share(results.filter(right((r) => r.rules ?? r.ai)), results)}`)
for (const result of ['refused', 'broken', 'failed']) console.log(`${result.padEnd(33)}${results.filter((r) => r.answer.result === result).length}`)
const answered = results.filter((r) => r.answer.inputTokens)
if (answered.length) console.log(`Tokens ${sum('inputTokens')} in, ${sum('outputTokens')} out; ${sum('cost').toFixed(4)} USD, for 1000 articles ${((sum('cost') / answered.length) * 1000).toFixed(2)} USD`)
console.log('Wrong:')
for (const r of results.filter((r) => r.ai !== r.slug)) console.log(`  ${r.title}: ${r.slug}, answered ${r.answer.result === 'ok' ? r.ai ?? 'none' : r.answer.result}`)
