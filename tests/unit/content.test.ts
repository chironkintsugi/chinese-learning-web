import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CATEGORIES, LESSONS } from '../../src/lessons'
import { SCENARIOS } from '../../src/scenarios'
import { isHanzi } from '../../src/speech'
import { TRANSCRIPTS } from '../../src/transcripts'
import { addLevel, LEVELS, WORDS, wordsOf } from '../../src/vocab'

const LATER = [4, 5, 6, 7]
const raw = (level: number) => readFileSync(`src/vocab/hsk-${level}.txt`, 'utf8')
for (const level of LATER) addLevel(level, raw(level))
const words = LEVELS.flatMap((l) => wordsOf(l.words))
const repeated = (ids: string[]) => ids.filter((id, i) => ids.indexOf(id) !== i)
const hasHanzi = (s: string) => [...s].some(isHanzi)

describe('vocabulary', () => {
  it('has an up-to-date index of the levels that load later (npm test -- -u writes it)', async () => {
    const index = LATER.map((level) => {
      const topics = raw(level).trim().split(/^# /m).slice(1).map((block) => {
        const [topic, ...lines] = block.trim().split('\n')
        return `# ${topic}\n${lines.map((l) => l.split('|')[0]).join(' ')}\n`
      })
      return `  ${level}: \`\n${topics.join('')}\`,\n`
    })
    await expect(`// Topics and words of src/vocab/, for progress and labels before a level has loaded. Written by "npm test -- -u"\nexport const INDEX: Record<number, string> = {\n${index.join('')}}\n`)
      .toMatchFileSnapshot('../../src/vocab-data-index.ts')
  })
  it('has no duplicate words', () => expect(repeated(words.map((w) => w.id))).toEqual([]))
  it('fills every field except emoji', () => {
    expect(words.filter((w) => !w.pinyin || !w.pos || !w.vi || !w.example || !w.exampleVi).map((w) => w.id)).toEqual([])
  })
  it('examples contain the exact word', () => expect(words.filter((w) => !w.example.includes(w.id)).map((w) => w.id)).toEqual([]))
})

describe('HSK 3.0', () => {
  // The syllabus lists some words twice; here they stand in the lowest level only
  const rows = readFileSync('tests/data/hsk30.csv', 'utf8').trim().split('\n').slice(1).map((l) => l.split(','))
  const levelOf = new Map<string, number>()
  const readings = new Map<string, string[]>()
  for (const [level, word, pinyin] of rows) {
    if (!levelOf.has(word)) levelOf.set(word, Number(level[0]))
    readings.set(word, [...(readings.get(word) ?? []), ...pinyin.split('/')])
  }
  const open = LEVELS.filter((l) => l.words.length)
  const plain = (s: string) => s.toLowerCase().replace(/[\s'’-]/g, '')

  it('knows the size of every level', () => {
    expect(LEVELS.map((l) => rows.filter(([level]) => Number(level[0]) === l.level).length)).toEqual(LEVELS.map((l) => l.planned))
  })
  it('an open level has all its words and no others', () => {
    for (const l of open) {
      const wanted = [...levelOf].filter(([, level]) => level === l.level).map(([word]) => word)
      expect(l.words.map((w) => w.id).sort(), l.name).toEqual(wanted.sort())
    }
  })
  it('gives the pinyin of the syllabus', () => {
    expect(words.filter((w) => !readings.get(w.id)!.some((p) => plain(p) === plain(w.pinyin))).map((w) => `${w.id} ${w.pinyin}`)).toEqual([])
  })
  it('sets hold 10 to 25 words of one topic', () => {
    expect(open.flatMap((l) => l.parts).filter((p) => !p.topic || p.words.length < 10 || p.words.length > 25).map((p) => p.topic)).toEqual([])
  })
  it('examples differ and use words of the same level or below', () => {
    expect(repeated(words.map((w) => w.example))).toEqual([])
    // Names, and parts of 没有 and 跳舞 that also stand alone
    const other = ['北京', '上海', '越南', '小明', '小白', '王', '李', '阮', '没', '跳']
    const tooHard = open.flatMap((l) => wordsOf(l.words).flatMap((w) => (w.example.match(/\p{Script=Han}+/gu) ?? []).flatMap((text) => {
      const unknown: string[] = []
      for (let i = 0; i < text.length;) {
        const n = [5, 4, 3, 2, 1].find((n) => i + n <= text.length && (other.includes(text.slice(i, i + n)) || (levelOf.get(text.slice(i, i + n)) ?? 99) <= l.level))
        if (!n) unknown.push(`${w.id}: ${text[i]}`)
        i += n ?? 1
      }
      return unknown
    })))
    expect(tooHard).toEqual([])
  })
  it('keeps the words that were taught before HSK 3.0', () => {
    const former = ['北京', '小姐', '白', '帮助', '报纸', '宾馆', '唱歌', '打篮球', '第一', '服务员', '公共汽车', '黑', '红', '火车站', '面条', '铅笔', '踢足球', '西瓜', '羊肉']
    expect(former.filter((w) => !WORDS.get(w)?.example)).toEqual([])
  })
})

describe('lessons', () => {
  it('ids are unique', () => {
    expect(repeated(LESSONS.map((l) => l.id))).toEqual([])
    expect(repeated(CATEGORIES.map((c) => c.slug))).toEqual([])
  })
  it('the server has an up-to-date list of them (npm test -- -u writes it)', async () => {
    const rows = LESSONS.map(({ id }) => `  '${id}': [${(TRANSCRIPTS[id] ?? []).map((s) => `\n    '${s.hanzi}',`).join('')}${id in TRANSCRIPTS ? '\n  ' : ''}],\n`)
    await expect(`// The lessons that ship with the app and the Chinese text of their sentences, for the server. Written by "npm test -- -u"\nexport const BUILT_IN_LESSONS: Record<string, string[]> = {\n${rows.join('')}}\n`)
      .toMatchFileSnapshot('../../shared/src/built-in-lessons.ts')
  })
  it('youtubeId has 11 characters', () => expect(LESSONS.filter((l) => l.youtubeId && !/^[\w-]{11}$/.test(l.youtubeId))).toEqual([]))
  it('transcripts belong to a lesson', () => {
    const ids = LESSONS.map((l) => l.id)
    expect(Object.keys(TRANSCRIPTS).filter((id) => !ids.includes(id))).toEqual([])
  })
  it('one pinyin syllable per character', () => {
    const wrong = Object.entries(TRANSCRIPTS).flatMap(([id, list]) =>
      list.filter((s) => s.pinyin.length !== [...s.hanzi].filter(isHanzi).length).map((s) => `${id}: ${s.hanzi}`))
    expect(wrong).toEqual([])
  })
})

describe('scenarios', () => {
  it('ids are unique', () => expect(repeated(SCENARIOS.map((s) => s.id))).toEqual([]))
  it('every turn is complete', () => {
    const wrong = SCENARIOS.flatMap((s) => s.turns
      .filter((t) => !hasHanzi(t.say) || !t.vi || !hasHanzi(t.sample) || !t.hints.length || t.hints.some(([zh, vi]) => !hasHanzi(zh) || !vi))
      .map((t) => `${s.id}: ${t.say}`))
    expect(wrong).toEqual([])
  })
})
