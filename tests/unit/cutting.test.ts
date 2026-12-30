import { describe, expect, it } from 'vitest'
import { addPinyin, mendPinyin } from '../../src/admin/article-text'
import { clash, joinNext, moveTime, setTime, splitAt, withHanzi } from '../../src/admin/cutting'
import { parseLesson, type LessonLine } from '../../src/admin/lesson-text'

const line = (hanzi: string, start = '', end = '', some: Partial<LessonLine> = {}): LessonLine => ({ hanzi, pinyin: null, vi: '', start, end, ...some })
const times = (lines: LessonLine[] | null) => lines?.map((l) => [l.start, l.end])

describe('times', () => {
  const lines = parseLesson('0:01 你好\n0:03 再见\n0:07 --> 0:09\n谢谢').lines
  it('are set to a hundredth of a second, never below zero', () => {
    expect(times(setTime(lines, 1, 'end', 5.4567))).toEqual([['0:01', '0:03'], ['0:03', '0:05.46'], ['0:07', '0:09']])
    expect(times(moveTime(lines, 0, 'start', -5))![0]).toEqual(['0:00', '0:03'])
    expect(moveTime([line('好')], 0, 'start', 0.1)).toBeNull()
    let moved = lines
    for (let i = 0; i < 3; i++) moved = moveTime(moved, 2, 'end', 0.1)!
    expect(moved[2].end).toBe('0:09.3')
  })
  it('take the end above along only where it touched this start', () => {
    expect(times(setTime(lines, 1, 'start', 3.4))!.slice(0, 2)).toEqual([['0:01', '0:03.4'], ['0:03.4', '0:07']])
    const apart = setTime(lines, 0, 'end', 2.5)
    expect(times(setTime(apart, 1, 'start', 3.4))![0]).toEqual(['0:01', '0:02.5'])
    // Not to before its own start
    expect(times(setTime(lines, 1, 'start', 0.5))![0]).toEqual(['0:01', '0:03'])
  })
  it('that overlap or go back are named', () => {
    const at = (a: string, b: string, c: string, d: string) => clash([line('一', a, b), line('二', c, d)], 1)
    expect(at('0:01', '0:03', '0:03', '0:05')).toBeNull()
    expect(at('0:01', '0:03.5', '0:03', '0:05')).toBeCloseTo(0.5)
    expect(at('0:04', '0:05', '0:03', '0:06')).toBe('order')
    expect([at('', '', '0:03', '0:05'), at('0:01', '0:09', '', ''), at('0:01', '0:09', 'x', '0:02'), clash([line('一', '0:01', '0:02')], 0)]).toEqual([null, null, null, null])
  })
})

describe('joining', () => {
  it('keeps everything of both', () => {
    const a = line('今天天气', '0:01', '0:03', { pinyin: 'jīn tiān tiān qì', vi: 'Thời tiết hôm nay' })
    const b = line('很好。', '0:03', '0:05', { pinyin: 'hěn hǎo', vi: 'rất đẹp.' })
    const c = line('再见')
    expect(joinNext([a, b, c], 0)).toEqual({ at: 4, lines: [line('今天天气很好。', '0:01', '0:05', { pinyin: 'jīn tiān tiān qì hěn hǎo', vi: 'Thời tiết hôm nay rất đẹp.' }), c] })
    expect(joinNext([a, c], 0)!.lines[0]).toMatchObject({ start: '0:01', end: '0:03', pinyin: null, vi: 'Thời tiết hôm nay' })
    expect([joinNext([a], 0), joinNext([], 0)]).toEqual([null, null])
    expect(joinNext([line('我用app'), line('ABC学')], 0)).toMatchObject({ at: 6, lines: [{ hanzi: '我用app ABC学' }] })
  })
})

describe('splitting', () => {
  const both = line('你好！我叫小明。', '0:01', '0:07', { pinyin: 'nǐ hǎo wǒ jiào xiǎo míng', vi: 'Xin chào! Tôi là Tiểu Minh.' })
  it('shares pinyin, time and translation', () => {
    const parts = [line('你好！', '0:01', '0:03', { pinyin: 'nǐ hǎo', vi: 'Xin chào!' }), line('我叫小明。', '0:03', '0:07', { pinyin: 'wǒ jiào xiǎo míng', vi: 'Tôi là Tiểu Minh.' })]
    expect(splitAt([both], 0, 3)).toEqual(parts)
    // Marks stay with the sentence that they end
    expect(splitAt([both], 0, 2)).toEqual(parts)
    expect(joinNext(parts, 0)!.lines).toEqual([both])
  })
  it('leaves a translation that has not two sentences with the first', () => {
    expect(splitAt([{ ...both, vi: 'Xin chào, tôi là Minh' }], 0, 3)!.map((l) => l.vi)).toEqual(['Xin chào, tôi là Minh', ''])
  })
  it('works without times and with pinyin that does not fit', () => {
    expect(splitAt([line('你好再见', '', '', { pinyin: 'nǐ' })], 0, 2)).toEqual([line('你好'), line('再见')])
    expect(times(splitAt([line('你好再见', '0:01', '')], 0, 2))).toEqual([['0:01', ''], ['', '']])
  })
  it('refuses a part without Chinese', () => {
    for (const place of [0, 7, 8]) expect(splitAt([both], 0, place), String(place)).toBeNull()
    expect(splitAt([line('OK你好')], 0, 2)).toBeNull()
  })
})

describe('changed characters', () => {
  const grown = line('他长大了。', '', '', { pinyin: 'tā zhǎng dà lə' })
  it('leave the pinyin of the others as it was corrected', async () => {
    expect(withHanzi(grown, '他长大了！').pinyin).toBe('tā zhǎng dà lə')
    expect(withHanzi(withHanzi(grown, '他长大'), '长大').pinyin).toBe('zhǎng dà')
    const typed = withHanzi(withHanzi(grown, '他们长大了。'), '他们都长大了。') // the second one before the first has its pinyin
    expect(typed.pinyin).toBeNull()
    const [done] = await addPinyin([typed])
    expect(done).toEqual({ ...grown, hanzi: '他们都长大了。', pinyin: 'tā men dōu zhǎng dà lə' })
    expect('was' in done).toBe(false)
  })
  it('get new pinyin when the old one did not fit', async () => {
    expect(mendPinyin({ hanzi: '你好', pinyin: 'nǐ' }, '你', null)).toBeNull()
    expect(mendPinyin({ hanzi: '你好', pinyin: 'nǐ' }, '你', ['nǐ'])).toBe('nǐ')
    expect(withHanzi(grown, '').pinyin).toBe('')
  })
})
