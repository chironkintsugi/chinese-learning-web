import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CLASSIFIER, TOPICS } from '../../shared/src/topics'
import { addLevel, LEVEL_OF, LEVELS, WORDS } from '../../src/vocab'

for (const level of [4, 5, 6, 7]) addLevel(level, readFileSync(`src/vocab/hsk-${level}.txt`, 'utf8'))

/** Words of the topics of the vocabulary, by level and name as in shared/topic-words.txt: "4 Cơ thể". */
const vocabulary = new Map<string, string[]>()
for (const l of LEVELS) for (const p of l.parts) {
  const key = `${l.level} ${p.topic}`
  vocabulary.set(key, [...(vocabulary.get(key) ?? []), ...p.words.map((w) => w.id)])
}

const LONGEST = 10

function readSource() {
  const words = new Map<string, Set<string>>(TOPICS.map((t) => [t.slug, new Set()]))
  // Any text uses the words of HSK 1 and 2, so they say less about its topic
  const half = new Set([...LEVEL_OF].filter(([, level]) => level <= 2).map(([w]) => w))
  const assigned = new Set<string>()
  const problems: string[] = []
  let slug = ''
  readFileSync('shared/topic-words.txt', 'utf8').split(/\r?\n/).forEach((line, i) => {
    const wrong = (what: string) => problems.push(`line ${i + 1}: ${what}`)
    if (!line || line.startsWith('//')) return
    if (line.startsWith('# ')) {
      slug = line.slice(2)
      if (slug !== 'none' && !words.has(slug)) wrong(`no topic ${slug}`)
      return
    }
    const add = (list: string[]) => list.forEach((w) => words.get(slug)?.add(w))
    if (line.startsWith('+ ')) {
      return add(line.slice(2).split(' ').map((entry) => {
        const w = entry.replace('~', '')
        if (!/^[\p{Script=Han}A-Z\d]+$/u.test(w) || w.length > LONGEST) wrong(`"${entry}" is no word`)
        if (w !== entry) half.add(w)
        return w
      }))
    }
    const [, key, mark, some] = line.match(/^(\d [^:]+?)(?:( -|:) (.+))?$/)!
    const all = vocabulary.get(key)
    if (!all) return wrong(`no topic of the vocabulary ${key}`)
    assigned.add(key)
    const named = some?.split(' ') ?? []
    for (const w of named) if (!all.includes(w)) wrong(`${w} is not in ${key}`)
    add(mark === ':' ? named : all.filter((w) => !named.includes(w)))
  })
  for (const key of vocabulary.keys()) if (!assigned.has(key)) problems.push(`${key} is missing`)
  return { words, half, problems }
}

/**
 * How many points the example sentences of the vocabulary give to a topic, without those of its own words; 1 is the average.
 * Splits the sentences without Intl.Segmenter, because its results differ between versions of Node.
 */
function common({ words, half }: ReturnType<typeof readSource>) {
  const topicsOf = new Map<string, string[]>()
  for (const [slug, list] of words) for (const w of list) topicsOf.set(w, [...(topicsOf.get(w) ?? []), slug])
  const points = new Map([...words.keys()].map((slug) => [slug, 0]))
  for (const { id, example } of WORDS.values()) for (let i = 0; i < example.length;) {
    let n = LONGEST
    while (n > 1 && !topicsOf.has(example.slice(i, i + n))) n--
    const word = example.slice(i, i + n)
    i += n
    const topics = (word !== id && topicsOf.get(word)) || []
    for (const slug of topics) {
      if (!words.get(slug)!.has(id)) points.set(slug, points.get(slug)! + (half.has(word) ? 0.5 : 1) * CLASSIFIER.shared ** (topics.length - 1))
    }
  }
  const average = [...points.values()].reduce((a, b) => a + b) / points.size
  return [...points].map(([slug, n]) => `  '${slug}': ${(n / average).toFixed(2)},\n`)
}

describe('words of the topics for reading passages', () => {
  const source = readSource()

  it('the list fits the vocabulary', () => expect(source.problems).toEqual([]))
  it('is up to date (npm test -- -u writes it)', async () => {
    const lines = [...source.words].map(([slug, list]) => `  '${slug}': '${[...list].map((w) => (source.half.has(w) ? `~${w}` : w)).join(' ')}',\n`)
    await expect(`import type { TopicSlug } from './topics.ts'

// Written by "npm test -- -u" from shared/topic-words.txt and the vocabulary

/** Which words speak for which topic; those with "~" count half. */
export const TOPIC_WORDS: Record<TopicSlug, string> = {
${lines.join('')}}

/** How much a topic gets from texts about other things: 2 is twice the average. Measured in the examples of the vocabulary. */
export const COMMON: Record<TopicSlug, number> = {
${common(source).join('')}}
`).toMatchFileSnapshot('../../shared/src/topic-words.ts')
  })
})
