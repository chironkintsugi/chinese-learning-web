import { describe, expect, it } from 'vitest'
import { parseCues, toSentences } from '../../src/custom'

describe('parseCues', () => {
  it('reads SRT and strips tags', () => {
    expect(parseCues('1\n00:00:01,000 --> 00:00:03,500\n<i>你好！</i>\nXin chào!\n\n2\n01:00:04,000 --> 01:00:07,000\n再见。\n').filter((c) => c.start !== undefined)).toEqual([
      { start: 1, end: 3.5, lines: ['你好！', 'Xin chào!'] },
      { start: 3604, end: 3607, lines: ['再见。'] },
    ])
  })
  it('reads VTT', () => expect(parseCues('WEBVTT\n\n00:01.000 --> 00:02.000\n你好').at(-1)).toEqual({ start: 1, end: 2, lines: ['你好'] }))
  it('reads a YouTube transcript', () => {
    expect(parseCues('0:03\n你好\n0:05 今天天气很好')).toEqual([{ start: 3, lines: ['你好'] }, { start: 5, lines: ['今天天气很好'] }])
  })
  it('leaves a time that is part of what is said', () => {
    expect(parseCues('0:01 --> 0:03\n10:30 我们出发\n\n0:05 再见')).toEqual([{ start: 1, end: 3, lines: ['10:30 我们出发'] }, { start: 5, lines: ['再见'] }])
  })
  it('reads plain lines', () => expect(parseCues('你好\nXin chào\n再见')).toEqual([{ lines: ['你好', 'Xin chào'] }, { lines: ['再见'] }]))
})

describe('toSentences', () => {
  it('adds pinyin, end times and translations', async () => {
    expect(await toSentences('0:03 你好！\nXin chào!\n0:05 再见')).toEqual([
      { hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào!', start: 3, end: 5 },
      { hanzi: '再见', pinyin: ['zài', 'jiàn'], vi: '', start: 5, end: 10 },
    ])
  })
  it('drops cues without Chinese', async () => expect(await toSentences('WEBVTT\n\n00:01.000 --> 00:02.000\nhello')).toEqual([]))
})
