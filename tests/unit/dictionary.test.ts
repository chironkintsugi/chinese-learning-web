import { readFile } from 'node:fs/promises'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { loadDictionary, meaningsOf, search, type Entry } from '../../src/dictionary'

let all: Entry[]
beforeAll(async () => {
  const text = await readFile('public/cvdict.txt', 'utf8')
  vi.stubGlobal('fetch', async () => new Response(text))
  all = await loadDictionary()
}, 30_000) // 10 MB, slow while the browser tests run

describe('data', () => {
  it('loads every row', () => {
    expect(all.length).toBeGreaterThan(120_000)
    expect(all.filter((e) => !e.simp || !e.pinyin || !e.senses[0])).toEqual([])
  })
  it('reads the meanings without accents and punctuation', () => {
    expect(all.find((e) => e.simp === '3C')!.vi).toBe('/ may tinh truyen thong va dien tu tieu dung / chung nhan bat buoc cua trung quoc ccc /')
  })
  it('keeps measure words apart from the meanings', () => {
    expect(all.find((e) => e.simp === '苹果')).toMatchObject({ senses: ['quả táo'], measures: ['颗'] })
    expect(all.filter((e) => e.measures.some((m) => !/^\p{Script=Han}+$/u.test(m)))).toEqual([])
    const measure = /^((lượng từ|LT):? *)?\p{Script=Han}+\[[^\]]*\]([,; ]+\p{Script=Han}+\[[^\]]*\])*$/iu
    expect(all.filter((e) => e.senses.some((x) => measure.test(x))).map((e) => e.simp)).toEqual(['二伏']) // there it is the meaning
  })
})

describe('from Chinese', () => {
  const top = (q: string, n = 3) => search(all, q, 'zh').slice(0, n).map((e) => e.simp)
  it.each([
    ['你好', '你好'], ['nihao', '你好'], ['nǐ hǎo', '你好'], ['ni hao', '你好'], ['pingguo', '苹果'], ['學習', '学习'], ['3c', '3C'], ['%', '%'],
  ])('%s → %s', (q, want) => expect(top(q)).toContain(want))
  it('reads letters as pinyin only', () => {
    const found = search(all, 'tao', 'zh')
    expect(found.length).toBeGreaterThan(10)
    expect(found.filter((e) => !e.key.startsWith('tao'))).toEqual([])
  })
  it('puts the tones that were typed first', () => expect(search(all, 'táo', 'zh')[0].pinyin).toBe('táo'))
  it('knows no tone when none was typed', () => expect(top('shi', 4)).toContain('是'))
  it('splits a sentence into words', () => expect(top('我今天去学校学习', 9)).toEqual(['我', '今天', '去', '学校', '学习']))
  it.each(['zzzzqq', 'quả táo', 'bác sĩ', '...', ' '])('finds nothing for "%s"', (q) => expect(top(q)).toEqual([]))
})

describe('from Vietnamese', () => {
  const find = (q: string) => search(all, q, 'vi').map((e) => e.simp)
  it.each([
    ['quả táo', '苹果'], ['qua tao', '苹果'], ['bác sĩ', '医生'], ['BÁC SĨ', '医生'], ['bac si', '医生'], ['bệnh viện', '医院'],
    ['ăn', '吃'], ['học', '学习'], ['đẹp', '美丽'], ['cảm ơn', '谢谢'],
  ])('%s → %s', (q, want) => expect(find(q).slice(0, 5)).toContain(want))
  it.each([['may tinh', '电脑'], ['táo', '苹果']])('finds %s inside a meaning', (q, want) => expect(find(q)).toContain(want))
  it.each([
    ['cha', ['父亲', '爸爸'], '擦'], // chà
    ['cho', ['给'], '狗'], // chó
    ['mua', ['买'], '雨'], // mưa
    ['ma', ['鬼'], '墓'], // mả
  ])('puts words spelled exactly like "%s" before those with other accents', (q, first, after) => {
    const found = find(q)
    for (const w of first) expect(found.slice(0, 5)).toContain(w)
    for (const w of first) expect(found.indexOf(w)).toBeLessThan((found.indexOf(after) + 41) % 41 || 41)
  })
  it.each([['bố', '爸爸'], ['cha', '爸爸'], ['mẹ', '妈妈'], ['nha', '家'], ['dep', '美']])('puts the everyday word for %s first: %s', (q, want) => expect(find(q).slice(0, 2)).toContain(want))
  it('keeps to the accents that were typed', () => expect(find('quả tạo')).not.toContain('苹果'))
  it('shows the meaning that the HSK sets teach first', () => {
    const father = all.find((e) => e.simp === '爸爸')!
    expect(meaningsOf(father)).toEqual(['bố', ...father.senses])
    expect(meaningsOf(all.find((e) => e.simp === '登机牌')!)).toEqual(all.find((e) => e.simp === '登机牌')!.senses)
  })
  it('does not read measure words as meanings', () => expect(find('ming')).not.toContain('医生'))
  it.each(['zzzzqq', '吃', '学习', '...', ' '])('finds nothing for "%s"', (q) => expect(find(q)).toEqual([]))
})
