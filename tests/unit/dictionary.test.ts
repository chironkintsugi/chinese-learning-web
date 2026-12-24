import { readFile } from 'node:fs/promises'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { loadDictionary, search, type Entry } from '../../src/dictionary'

let all: Entry[]
beforeAll(async () => {
  const text = await readFile('public/cvdict.txt', 'utf8')
  vi.stubGlobal('fetch', async () => new Response(text))
  all = await loadDictionary()
})
const top = (q: string, n = 3) => search(all, q).slice(0, n).map((e) => e.simp)

describe('search', () => {
  it('loads every row', () => {
    expect(all.length).toBeGreaterThan(120_000)
    expect(all.filter((e) => !e.simp || !e.pinyin || !e.senses[0])).toEqual([])
  })
  it.each([
    ['你好', '你好'], ['nihao', '你好'], ['nǐ hǎo', '你好'], ['ni hao', '你好'], ['pingguo', '苹果'],
    ['學習', '学习'], ['quả táo', '苹果'], ['bác sĩ', '医生'],
  ])('%s → %s', (q, want) => expect(top(q)).toContain(want))
  it('splits a sentence into words', () => expect(top('我今天去学校学习', 9)).toEqual(['我', '今天', '去', '学校', '学习']))
  it('returns nothing for nonsense', () => expect(top('zzzzqq')).toEqual([]))
})
