import { describe, expect, it } from 'vitest'
import { canRestore, firstUntimed, LessonCategory, LessonId, LessonSentence, minutesOf, missingInLesson, SaveLesson } from '../../shared/src/lessons'
import { addPinyin } from '../../src/admin/article-text'
import { shippedDraft } from '../../src/admin/lesson-drafts'
import { addTranslation, clock, parseLesson, seconds, timesFit, toLessonLine, toLessonSentence, writeLesson } from '../../src/admin/lesson-text'
import { youtubeId } from '../../src/custom'
import { CATEGORIES } from '../../src/lessons'

const rows = (text: string) => parseLesson(text).lines.map((l) => [l.start, l.end, l.hanzi, l.vi])
const ZH = '1\n00:00:01,000 --> 00:00:03,500\n你好！\n\n2\n00:00:04,000 --> 00:00:07,000\n10:30 我们出发。\n\n3\n01:00:08,250 --> 01:00:09,000\n再见。\n'
const VI = '1\n00:00:01,200 --> 00:00:03,900\nXin chào!\n\n2\n00:00:03,950 --> 00:00:05,000\n10 giờ 30\n\n3\n00:00:05,000 --> 00:00:07,000\nchúng ta đi.\n\n4\n00:30:00,000 --> 00:30:02,000\nQuảng cáo\n'

describe('times', () => {
  it('are written for people and read again', () => {
    for (const [n, text] of [[0, '0:00'], [3.2, '0:03.2'], [65.123, '1:05.123'], [3604.05, '1:00:04.05'], [59.9996, '1:00']] as const) expect(clock(n)).toBe(text)
    for (const [text, n] of [['0:03.2', 3.2], ['00:01:05,250', 65.25], ['65.5', 65.5], [' 1:00:04 ', 3604], ['90', 90]] as const) expect(seconds(text)).toBeCloseTo(n, 6)
    for (const text of ['', 'a', '1:5', '1:75', '1:', '-1', '1:00.1234']) expect(seconds(text), text).toBeNull()
  })
  it('fit when there are both or none, in order', () => {
    const fits = (start: string, end: string) => timesFit({ hanzi: '好', pinyin: null, vi: '', start, end })
    expect([fits('', ''), fits('0:01', '0:02'), fits('0:01', ''), fits('', '0:02'), fits('0:02', '0:02'), fits('x', '0:02')]).toEqual([true, true, false, false, false, false])
  })
})

describe('parseLesson', () => {
  it('reads subtitles, one sentence each', () => {
    expect(rows(ZH)).toEqual([['0:01', '0:03.5', '你好！', ''], ['0:04', '0:07', '10:30 我们出发。', ''], ['1:00:08.25', '1:00:09', '再见。', '']])
    expect(parseLesson(ZH).lost).toEqual([])
    expect(rows('WEBVTT\nKind: captions\n\n00:01.000 --> 00:02.000\n<i>你好！</i>\nNǐ hǎo!\nXin chào!')).toEqual([['0:01', '0:02', '你好！', 'Xin chào!']])
  })
  it('reads a transcript copied from YouTube, whose ends are missing', () => {
    expect(rows('0:03\n你好\n0:05 今天天气很好')).toEqual([['0:03', '0:05', '你好', ''], ['0:05', '0:10', '今天天气很好', '']])
  })
  it('puts Vietnamese subtitles below the Chinese ones to the sentences at their time', () => {
    const { lines, lost } = parseLesson(`${ZH}\n${VI}`)
    expect(lines.map((l) => l.vi)).toEqual(['Xin chào!', '10 giờ 30 chúng ta đi.', ''])
    expect(lost).toEqual(['Quảng cáo'])
    // Not to one that has its own translation
    expect(parseLesson('0:01 --> 0:03\n你好\nChào\n\n0:01 --> 0:03\n[Nhạc]')).toMatchObject({ lines: [{ vi: 'Chào' }], lost: ['[Nhạc]'] })
  })
  it('splits a text without times like an article', () => {
    expect(rows('你好！我叫小明。\nXin chào! Tôi là Tiểu Minh.\n\n再见。')).toEqual([['', '', '你好！', 'Xin chào!'], ['', '', '我叫小明。', 'Tôi là Tiểu Minh.'], ['', '', '再见。', '']])
    expect(parseLesson('Bài một\n你好')).toMatchObject({ lost: ['Bài một'] })
  })
  it('keeps corrected pinyin', () => expect(parseLesson('0:01 长大', new Map([['长大', 'zhǎng dà']])).lines[0].pinyin).toBe('zhǎng dà'))
  it('is quick with long and strange files', () => {
    const start = process.cpuUsage() // not the clock, which also counts what other programs do
    parseLesson(Array.from({ length: 2000 }, (_, i) => `${clock(i)} --> ${clock(i + 1)}\n你好！`).join('\n\n') + '\n\n' + Array.from({ length: 2000 }, (_, i) => `${clock(i)} --> ${clock(i + 1)}\nChào!`).join('\n\n'))
    for (const s of ['{\\a', '--:-- ', '0:', '<', '0:01 ']) parseLesson(`0:01 好\n${s.repeat(20_000)}`)
    const { user, system } = process.cpuUsage(start)
    expect((user + system) / 1000).toBeLessThan(2000)
  })
})

describe('writeLesson', () => {
  it('writes what parseLesson() reads again', () => {
    for (const text of [ZH, `${ZH}\n${VI}`, '0:03 你好\n0:05 今天天气很好', '你好！\nXin chào!\n再见。', '你好\n0:05 再见']) {
      const { lines } = parseLesson(text)
      expect(parseLesson(writeLesson(lines)).lines).toEqual(lines)
    }
  })
  it('loses no sentence whose time is missing or wrong', () => {
    const [a, b] = parseLesson(ZH).lines
    const text = writeLesson([a, { ...b, start: 'x' }])
    expect(text).toContain('--:-- --> --:--')
    expect(parseLesson(text.replaceAll('\n', '\r\n')).lines).toEqual([a, { ...b, start: '', end: '' }])
  })
})

describe('addTranslation', () => {
  it('goes by time', () => {
    const { lines, lost, placed } = addTranslation(parseLesson(ZH).lines, VI)
    expect([lines.map((l) => l.vi), lost, placed]).toEqual([['Xin chào!', '10 giờ 30 chúng ta đi.', ''], ['Quảng cáo'], 2])
  })
  it('goes by number when one side has no times', () => {
    const plain = parseLesson('你好！\n再见。').lines
    expect(addTranslation(plain, 'Xin chào!\n\nTạm biệt.').lines.map((l) => l.vi)).toEqual(['Xin chào!', 'Tạm biệt.'])
    expect(addTranslation(plain, '0:01 Xin chào!\n0:02 Tạm biệt.').lines.map((l) => l.vi)).toEqual(['Xin chào!', 'Tạm biệt.'])
    expect(addTranslation(plain, 'Xin chào!')).toEqual({ lines: plain, lost: ['Xin chào!'], placed: 0 })
  })
  it('keeps what a sentence had when it gets nothing', () => {
    const lines = parseLesson('0:01 --> 0:02\n你好\nChào\n\n0:05 --> 0:06\n再见\nTạm biệt').lines
    expect(addTranslation(lines, '0:01 --> 0:02\nXin chào').lines.map((l) => l.vi)).toEqual(['Xin chào', 'Tạm biệt'])
  })
})

describe('contract', () => {
  it('takes every line that fits, and gives the same line back', async () => {
    const lines = await addPinyin(parseLesson(`${ZH}\n${VI}`).lines) as ReturnType<typeof parseLesson>['lines']
    const sentences = lines.map((l) => LessonSentence.parse(toLessonSentence(l)))
    expect(sentences.map(toLessonLine)).toEqual(lines)
  })
  it('says what is missing', () => {
    const lesson = { title: 'A', youtubeId: '', category: 'family' as const, level: 1, source: 'x', rights: 'own' as const, sentences: [{}] }
    expect(missingInLesson(lesson)).toEqual([])
    expect(missingInLesson({ ...lesson, youtubeId: 'dQw4w9WgXcQ' })).toEqual(['times'])
    expect(missingInLesson({ title: ' ', youtubeId: '', category: null, level: null, source: '', rights: null, sentences: [] })).toEqual(['title', 'text', 'category', 'level', 'source', 'rights'])
    expect([firstUntimed([{ start: 1, end: 3 }, { start: 2, end: 4 }]), firstUntimed([{ start: 1, end: 3 }, {}]), firstUntimed([{ start: 5, end: 6 }, { start: 1, end: 2 }])]).toEqual([-1, 1, 1])
    expect([minutesOf([]), minutesOf([{ end: 200 }]), minutesOf(Array(24).fill({}))]).toEqual([1, 3, 2])
  })
  it('knows the categories of the web app', () => expect(LessonCategory.options).toEqual(CATEGORIES.map((c) => c.slug)))
  it('finds the video in a link', () => {
    for (const link of ['https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3', 'youtu.be/dQw4w9WgXcQ?si=x', 'https://m.youtube.com/shorts/dQw4w9WgXcQ']) expect(youtubeId(link)).toBe('dQw4w9WgXcQ')
    for (const link of ['', 'dQw4w9WgXcQ', 'https://example.com/watch?v=dQw4w9WgXcQ', 'https://youtu.be/short']) expect(youtubeId(link)).toBeNull()
  })
})

describe('lessons that ship with the app', () => {
  it('can be saved as they are; those with sentences lack nothing', () => {
    for (const { id } of CATEGORIES.flatMap((c) => c.lessons)) {
      const draft = shippedDraft(id)!
      expect(LessonId.safeParse(id).success, id).toBe(true)
      const body = SaveLesson.parse({ ...draft, youtubeId: '', sentences: draft.lines.map(toLessonSentence), levelBy: 'person' })
      expect(missingInLesson(body), id).toEqual(draft.lines.length ? [] : ['text', 'source', 'rights'])
      expect(body).toMatchObject({ title: draft.title, cover: draft.cover, emoji: draft.emoji })
    }
    expect(shippedDraft('animation-1')).toBe(shippedDraft('animation-1'))
    expect([shippedDraft('a1'), LessonId.safeParse('a1').success, LessonId.safeParse('animation-1000').success]).toEqual([null, false, false])
  })
  it('come back only where scores stay right', () => {
    expect([canRestore({ publishedHanzi: null }, []), canRestore({ publishedHanzi: ['一', '二'] }, ['一', '2']), canRestore({ publishedHanzi: ['一'] }, [])]).toEqual([true, true, false])
  })
})
