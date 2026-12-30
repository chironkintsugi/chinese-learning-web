import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { classify, topicWords } from '../../shared/src/classify'
import { CLASSIFIER, TOPICS } from '../../shared/src/topics'

/**
 * Passages written by an AI, four and more for each topic. tuning.txt was looked at while the word list was written.
 * check.txt was written afterwards and measured once: of 88 passages the right topic was among the first three for 83,
 * and 39 of the 42 certain ones were right. Improving the list with its mistakes makes it worthless as a check:
 * move the passages to tuning.txt then and write new ones.
 */
const read = (file: string) => readFileSync(`tests/data/passages/${file}.txt`, 'utf8').trim().split(/(?:\r?\n){2}/).map((block) => {
  const [slug, title, ...text] = block.split(/\r?\n/)
  return { slug: slug.slice(2), title, text: text.join('\n') }
})
const words = topicWords({ topics: [], words: [] })

function measure(file: string) {
  const results = read(file).map((p) => ({ slug: p.slug, ...classify(p, words, CLASSIFIER) }))
  const certain = results.filter((r) => r.certain)
  return {
    amongThree: results.filter((r) => r.suggestions.some((s) => s.slug === r.slug)).length / results.length,
    certain: certain.length / results.length,
    certainAndRight: certain.filter((r) => r.suggestions[0].slug === r.slug).length / certain.length,
  }
}

describe('sorting passages into topics', () => {
  it.each(['tuning', 'check'])('%s.txt has enough passages for every topic, none twice', (file) => {
    const passages = read(file)
    for (const { slug } of TOPICS) expect(passages.filter((p) => p.slug === slug).length, slug).toBeGreaterThanOrEqual(4)
    expect(passages.filter((p) => !TOPICS.some((t) => t.slug === p.slug) || !p.title || p.text.length < 60)).toEqual([])
    expect(new Set([...read('tuning'), ...read('check')].map((p) => p.text)).size).toBe(read('tuning').length + read('check').length)
  })

  // The goal is 0.9 for both. Other versions of Node split some words differently, so a few passages are left as room
  it('gets passages right that were not used for the word list', () => {
    const result = measure('check')
    expect(result.amongThree).toBeGreaterThanOrEqual(0.9)
    expect(result.certainAndRight).toBeGreaterThanOrEqual(0.85)
    expect(result.certain).toBeGreaterThanOrEqual(0.4)
  })
  it('gets the others right', () => {
    const result = measure('tuning')
    expect(result.amongThree).toBeGreaterThanOrEqual(0.95)
    expect(result.certainAndRight).toBeGreaterThanOrEqual(0.95)
  })
})
