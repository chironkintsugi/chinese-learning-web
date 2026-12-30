import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ArticleSentence } from '../../shared/src/articles'
import { addPinyin, decode, parseArticle, pinyinFits, readArticle, splitChinese, splitVietnamese, suggestLevel, toLine, toSentence, writeArticle } from '../../src/admin/article-text'

const pairs = (text: string) => parseArticle(text).lines.map((l) => [l.hanzi, l.vi])
const starts = (text: string) => parseArticle(text).lines.map((l) => !!l.para)

describe('splitting', () => {
  it('ends Chinese sentences where they end', () => {
    expect(splitChinese('你好！我叫小明。你呢？')).toEqual(['你好！', '我叫小明。', '你呢？'])
    expect(splitChinese('“你好！”他说。我笑了。')).toEqual(['“你好！”他说。', '我笑了。'])
    expect(splitChinese('他说：“你好！”“你好！”我说。')).toEqual(['他说：“你好！”', '“你好！”我说。'])
    expect(splitChinese('我……我不知道……真的？！没有标点')).toEqual(['我……我不知道……真的？！', '没有标点'])
    expect(splitChinese('好的。OK！走吧。')).toEqual(['好的。OK！', '走吧。'])
    expect(splitChinese('价格是3.5元。')).toEqual(['价格是3.5元。'])
  })
  it('loses no character', () => {
    for (const text of ['“你好！”他说。“走吧！”', '！！你好', '（你好。）再见。”', '你好。”。。', '「你好？」「好！」他笑了']) expect(splitChinese(text).join('')).toBe(text)
  })
  it('is quick with strange texts', () => {
    const start = performance.now()
    for (const s of ['”', '。', '。”', '“。', '*a', '. ', 'a. ']) {
      const text = `好${s.repeat(20_000)}`
      splitChinese(text)
      splitVietnamese(text)
      readArticle('a.md', text)
    }
    expect(performance.now() - start).toBeLessThan(3000)
  })
  it('does not take a pause or a short form for the end of a Vietnamese sentence', () => {
    expect(splitVietnamese('Xin chào! Tôi ở TP. Hồ Chí Minh. Còn bạn?')).toEqual(['Xin chào!', 'Tôi ở TP. Hồ Chí Minh.', 'Còn bạn?'])
    expect(splitVietnamese('Tôi... không biết. Thật đấy!')).toEqual(['Tôi... không biết.', 'Thật đấy!'])
  })
})

describe('parseArticle', () => {
  it('puts a translation to the line above it', () => {
    expect(pairs('你好！\nXin chào!\n再见。\n谢谢。\nCảm ơn.')).toEqual([['你好！', 'Xin chào!'], ['再见。', ''], ['谢谢。', 'Cảm ơn.']])
    // Time and numbers are text here, not subtitles
    expect(pairs('10:30 我们出发。\n10 giờ 30 chúng tôi đi.')).toEqual([['10:30 我们出发。', '10 giờ 30 chúng tôi đi.']])
    expect(pairs('好是什么意思？\nChữ 好 nghĩa là tốt.')).toEqual([['好是什么意思？', 'Chữ 好 nghĩa là tốt.']])
    expect(pairs('我学越南语。\nXin chào是越南语的“你好”。')).toHaveLength(2)
  })
  it('splits a paragraph together with its translation when both have as many sentences', () => {
    expect(pairs('你好！我叫小明。\nXin chào! Tôi tên là Tiểu Minh.')).toEqual([['你好！', 'Xin chào!'], ['我叫小明。', 'Tôi tên là Tiểu Minh.']])
    const { lines, whole } = parseArticle('你好！我叫小明。\nXin chào, tôi tên là Tiểu Minh.')
    expect([lines.map((l) => [l.hanzi, l.vi]), whole]).toEqual([[['你好！我叫小明。', 'Xin chào, tôi tên là Tiểu Minh.']], 1])
  })
  it('matches a whole translation that stands below the whole text', () => {
    expect(pairs('你好！\n\n再见。\n\nXin chào!\n\nTạm biệt.')).toEqual([['你好！', 'Xin chào!'], ['再见。', 'Tạm biệt.']])
    expect(pairs('你好！\nXin chào!\n(cách nói thân mật)')).toEqual([['你好！', 'Xin chào! (cách nói thân mật)']])
  })
  it('does not take pinyin for a translation', () => {
    expect(parseArticle('你好！\nNǐ hǎo!\nXin chào!')).toMatchObject({ lines: [{ hanzi: '你好！', vi: 'Xin chào!' }], pinyin: 1, lost: [] })
  })
  it('names what it cannot place', () => {
    expect(parseArticle('Bài một\n你好！')).toMatchObject({ lost: ['Bài một'], lines: [{ hanzi: '你好！' }] })
    expect(parseArticle(' \n\n')).toEqual({ lines: [], lost: [], whole: 0, pinyin: 0 })
  })
  it('knows where paragraphs begin', () => {
    expect(starts('一。二。\n三。')).toEqual([false, false, true])
    expect(starts('一。\n二。\n\n三。')).toEqual([false, false, true])
    expect(starts('一。\nMột.\n二。\nHai.')).toEqual([false, false])
    expect(starts('一。\nMột.\n\n二。\nHai.')).toEqual([false, true])
  })
  it('keeps corrected pinyin of sentences that stay', () => {
    expect(parseArticle('长大了。你好。', new Map([['长大了。', 'corrected']])).lines.map((l) => l.pinyin)).toEqual(['corrected', null])
  })
  it('writes a text in which it finds the same again', () => {
    for (const text of [
      '一。二。\n三。', '一。\n二。\n\n三。四！', '一。\nMột.\n二。\nHai.', '一。\nMột.\n二。\n\n三。四。\nBa và bốn.', '标题\n\n第一行\n第二行\n\n“你好！”他说。走吧。', '',
    ]) {
      const { lines } = parseArticle(text)
      expect(parseArticle(writeArticle(lines)).lines, text).toEqual(lines)
    }
  })
  it('takes the passages of the tests as they are', async () => {
    const passages = readFileSync('tests/data/passages/check.txt', 'utf8').trim().split(/(?:\r?\n){2}/).map((b) => b.split(/\r?\n/).slice(2).join('\n'))
    for (const text of passages) {
      const { lines, lost } = parseArticle(text)
      expect(lost).toEqual([])
      expect(lines.map((l) => l.hanzi).join('').replace(/\s/g, '')).toBe(text.replace(/\s/g, ''))
      for (const l of await addPinyin(lines)) expect(ArticleSentence.safeParse(toSentence(l)).success, l.hanzi).toBe(true)
    }
  })
})

describe('pinyin', () => {
  it('is added where it is missing and has to fit', async () => {
    const [made, typed] = await addPinyin([{ hanzi: '你好，世界！', pinyin: null, vi: '' }, { hanzi: '长大', pinyin: '', vi: '' }])
    expect([made.pinyin, typed.pinyin]).toEqual(['nǐ hǎo shì jiè', ''])
    expect([made, typed, { ...typed, pinyin: ' zhǎng  dà ' }, { ...typed, pinyin: 'zhǎng d4' }].map(pinyinFits)).toEqual([true, false, true, false])
    const sentence = toSentence({ ...made, para: true })
    expect(sentence).toEqual({ hanzi: '你好，世界！', pinyin: ['nǐ', 'hǎo', 'shì', 'jiè'], vi: '', para: true })
    expect(toLine(sentence)).toEqual({ ...made, para: true })
  })
  it('exists for characters outside the usual range as well', async () => {
    for (const l of await addPinyin([{ hanzi: '𠮷野家很好。', pinyin: null, vi: '' }, { hanzi: '二〇二六年，人们说㐂', pinyin: null, vi: '' }])) expect(pinyinFits(l), l.hanzi).toBe(true)
  })
})

describe('suggestLevel', () => {
  const level = (hanzi: string) => suggestLevel([{ hanzi }])
  it('is the lowest one that covers most of the words', () => {
    expect(level('我爱你。你好！')).toEqual({ level: 1, share: 1 })
    expect(level('政府采取措施促进经济可持续发展，缓解就业压力。')!.level).toBeGreaterThanOrEqual(5)
    expect(level('Hello')).toBeNull()
    expect(suggestLevel([])).toBeNull()
  })
  it('judges a word that is in no list by its characters', () => expect(level('我吃牛肉面。')!.level).toBeLessThanOrEqual(3))
  it('finds nothing easier than the hardest level for unknown characters', () => expect(level('龘㐂')).toEqual({ level: 7, share: 0 }))
})

describe('files', () => {
  it('finds the title in a heading or in a first line that looks like one', () => {
    expect(readArticle('a.md', '# 我的**家** #\n\n我家有[四口人](https://x.y)。\n- *爸爸*和妈妈\n1. 我\n\n---\n> 完。')).toEqual({ title: '我的家', text: '我家有四口人。\n爸爸和妈妈\n我\n\n\n完。' })
    expect(readArticle('a.txt', '\uFEFF我的家\r\n\r\n我家有四口人。')).toEqual({ title: '我的家', text: '我家有四口人。' })
    expect(readArticle('我的家.txt', '我家有四口人。爸爸很高。\nNhà tôi có bốn người.')).toMatchObject({ title: '我的家', text: '我家有四口人。爸爸很高。\nNhà tôi có bốn người.' })
    expect(readArticle('a.txt', '只有一行')).toEqual({ title: '', text: '只有一行' })
  })
  it('leaves signs in a text alone that only look like Markdown', () => {
    expect(readArticle('a.md', '3*4=12，a_b_c 是名字。\n\\*不是重点\\*').text).toBe('3*4=12，a_b_c 是名字。\n*不是重点*')
    expect(readArticle('a.txt', '# 不是标题。\n你好').text).toContain('# 不是标题。')
  })
  it('reads UTF-8, GBK and UTF-16, and refuses what is no text', () => {
    expect(decode(new TextEncoder().encode('你好'))).toBe('你好')
    expect(decode(new Uint8Array([0xc4, 0xe3, 0xba, 0xc3]))).toBe('你好')
    expect(decode(new Uint8Array([0xff, 0xfe, 0x60, 0x4f, 0x7d, 0x59]))).toBe('你好')
    expect(decode(new Uint8Array([0x50, 0x4b, 3, 4, 0, 0, 8, 0]))).toBeNull()
    expect(decode(new Uint8Array())).toBe('')
  })
})
