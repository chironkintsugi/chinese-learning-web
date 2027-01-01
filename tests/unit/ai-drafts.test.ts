import { describe, expect, it } from 'vitest'
import { missingIn } from '@schinese/shared'
import { addDrafts, keepDrafts, translationPart, withoutDrafts } from '../../src/admin/ai-drafts'
import { ARTICLES, NEW } from '../../src/admin/article-drafts'
import { parseArticle, toLine, toSentence, writeArticle, type Line } from '../../src/admin/article-text'

const line = (hanzi: string, vi = '', draft?: true): Line => ({ hanzi, pinyin: null, vi, ...(draft && { draft }) })
const numbered = (n: number, vi = '') => Array.from({ length: n }, (_, i) => line(`第${i}句。`, vi))

describe('translationPart', () => {
  it('goes through all missing sentences, each once', () => {
    const lines = numbered(50).map((l, i) => (i % 7 === 3 ? { ...l, vi: 'Có rồi.' } : l))
    const asked: string[] = []
    let parts = 0
    for (let part = translationPart(lines, 0); part; part = translationPart(lines, part.next)) {
      asked.push(...part.sentences.filter((s) => s.asked).map((s) => s.hanzi))
      parts++
    }
    expect(asked).toEqual(lines.filter((l) => !l.vi).map((l) => l.hanzi))
    expect(parts).toBe(3)
    expect(translationPart(numbered(3, 'x'), 0)).toBeNull()
    expect(translationPart([], 0)).toBeNull()
  })

  it('shows two sentences before, and keeps long ones apart', () => {
    const lines = [line('一。', 'Một.'), line('二。', 'Hai.'), line('三。', 'Ba.'), line('好'.repeat(1400)), line('好'.repeat(1400)), line('六。')]
    expect(translationPart(lines, 0)).toMatchObject({ next: 4, sentences: [{ hanzi: '二。', vi: 'Hai.', asked: false }, { hanzi: '三。', asked: false }, { asked: true }] })
    // What the part before asked for stays without an answer, but is not asked for again
    expect(translationPart(lines, 4)!.sentences.map((s) => s.asked)).toEqual([false, false, true, true])
  })
})

describe('addDrafts', () => {
  it('fills in what is still missing, by the characters of the sentence', () => {
    const asked = [{ hanzi: '你好。' }, { hanzi: '再见。' }, { hanzi: '你好。' }]
    const now = [line('谢谢。'), line('你好。'), line('再见。', 'Người gõ.'), line('你好。')]
    expect(addDrafts(now, asked, ['Chào.', 'Tạm biệt.', 'Xin chào.'])).toEqual([line('谢谢。'), line('你好。', 'Chào.', true), line('再见。', 'Người gõ.'), line('你好。', 'Xin chào.', true)])
  })

  it('leaves out what is no translation', () => {
    const now = [line('你好。'), line('再见。'), line('谢谢。'), line('好。')]
    expect(addDrafts(now, now, ['你好吗', 'zàijiàn ǎ', null, ' '])).toEqual(now)
  })

  it('can be taken back, except for what somebody has looked at', () => {
    const added = [line('你好。', 'Chào.', true), line('再见。', 'Tạm biệt.', true)]
    const now = [line('你好。', 'Chào.', true), line('再见。', 'Tạm biệt.'), line('谢谢。', 'Cảm ơn.', true)]
    expect(withoutDrafts(now, added).map((l) => l.vi)).toEqual(['', 'Tạm biệt.', 'Cảm ơn.'])
  })
})

describe('drafts in the big field', () => {
  const before = [line('你好。', 'Xin chào.', true), line('再见。', 'Tạm biệt.', true), line('谢谢。', 'Cảm ơn.')]
  const after = (text: string) => keepDrafts(parseArticle(text).lines, before).map((l) => [l.vi, !!l.draft])

  it('stay drafts while other things are changed', () => {
    expect(after(writeArticle(before))).toEqual([['Xin chào.', true], ['Tạm biệt.', true], ['Cảm ơn.', false]])
    expect(after('再见。\nTạm biệt.\n\n好。\nTốt.\n\n你好。\nXin chào.')).toEqual([['Tạm biệt.', true], ['Tốt.', false], ['Xin chào.', true]])
  })

  it('are those of a person once somebody types into them', () => {
    expect(after('你好。\nChào bạn.\n再见。\nTạm biệt.')).toEqual([['Chào bạn.', false], ['Tạm biệt.', true]])
  })

  it('stay drafts when their sentences are corrected or joined', () => {
    expect(after('您好。\nXin chào.')).toEqual([['Xin chào.', true]])
    expect(after('你好，再见。\nXin chào. Tạm biệt.')).toEqual([['Xin chào. Tạm biệt.', true]])
  })
})

describe('a draft', () => {
  it('reaches the server and comes back, and looking at it is a change', () => {
    const sentence = { hanzi: '你好。', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào.', draft: true as const }
    expect(toSentence(toLine(sentence))).toEqual(sentence)
    expect(toSentence({ ...toLine(sentence), vi: ' ' })).not.toHaveProperty('draft')
    const draft = { ...NEW, lines: [toLine(sentence)] }
    expect(ARTICLES.same(draft, { ...draft, lines: [{ ...draft.lines[0], draft: undefined }] })).toBe(false)
    // Neither is the other mark
    expect(ARTICLES.same(draft, { ...draft, lines: [{ ...draft.lines[0], draft: undefined, para: true }] })).toBe(false)
  })

  it('keeps the article from being submitted', () => {
    const whole = { title: '好', topics: { main: 'food' as const, more: [] }, level: 1, source: 'x', rights: 'own' as const }
    expect(missingIn({ ...whole, sentences: [{}, { draft: true }] })).toEqual(['drafts'])
    expect(missingIn({ ...whole, sentences: [{}] })).toEqual([])
  })
})
