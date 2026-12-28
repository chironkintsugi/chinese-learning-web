import { readFile } from 'node:fs/promises'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { loadDictionary, search, type Entry } from '../../src/dictionary'

let all: Entry[]
beforeAll(async () => {
  const text = await readFile('public/cvdict.txt', 'utf8')
  vi.stubGlobal('fetch', async () => new Response(text))
  all = await loadDictionary()
}, 30_000) // 10 MB, slow while the browser tests run
const top = (q: string, n = 3) => search(all, q).slice(0, n).map((e) => e.simp)

describe('search', () => {
  it('loads every row', () => {
    expect(all.length).toBeGreaterThan(120_000)
    expect(all.filter((e) => !e.simp || !e.pinyin || !e.senses[0])).toEqual([])
  })
  it('reads the meanings without accents and punctuation', () => {
    expect(all.find((e) => e.simp === '3C')!.vi).toBe('/ may tinh truyen thong va dien tu tieu dung / chung nhan bat buoc cua trung quoc ccc /')
  })
  it.each([
    ['你好', '你好'], ['nihao', '你好'], ['nǐ hǎo', '你好'], ['ni hao', '你好'], ['pingguo', '苹果'],
    ['學習', '学习'], ['quả táo', '苹果'], ['bác sĩ', '医生'],
  ])('%s → %s', (q, want) => expect(top(q)).toContain(want))
  it.each([
    ['bac si', '医生'], ['may tinh', '电脑'], ['qua tao', '苹果'], ['táo', '苹果'], ['bệnh viện', '医院'], ['BÁC SĨ', '医生'],
  ])('finds the Vietnamese %s without accents or inside a meaning', (q, want) => expect(search(all, q).map((e) => e.simp)).toContain(want))
  it('keeps to the accents that were typed', () => {
    expect(search(all, 'quả tạo').map((e) => e.simp)).not.toContain('苹果')
  })
  it('still finds the sound first', () => expect(top('tao', 12).filter((w) => ['套', '桃', '逃', '讨'].includes(w)).length).toBeGreaterThan(1))
  it('splits a sentence into words', () => expect(top('我今天去学校学习', 9)).toEqual(['我', '今天', '去', '学校', '学习']))
  it('returns nothing for nonsense', () => expect(top('zzzzqq')).toEqual([]))
})
