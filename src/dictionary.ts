import { SCENARIOS } from './scenarios'
import { isHanzi } from './speech'
import { TRANSCRIPTS } from './transcripts'
import { LEVEL_OF, WORDS } from './vocab'
import { plain } from './words'

// Data: CVDICT by Phong Phan (CC BY-SA 4.0), converted to columns in public/cvdict.txt
export type Entry = { simp: string; trad: string; pinyin: string; senses: string[]; measures: string[]; key: string; vi: string }

let loading: Promise<Entry[]> | null = null
export function loadDictionary(): Promise<Entry[]> {
  loading ??= fetch('/cvdict.txt').then(async (r) => {
    if (!r.ok) throw new Error(String(r.status))
    const text = await r.text()
    const folded = fold(split(text.replace(READING, ' '))).split('\n')
    return text.split('\n').map((line, i) => {
      const [simp, trad, pinyin, senses, cl] = line.split('\t')
      return { simp, trad, pinyin, senses: senses.split(' / '), measures: cl ? cl.split(' ') : [], key: letters(pinyin), vi: `/ ${folded[i].split('\t')[3]} /` }
    })
  }).catch((e) => {
    loading = null // allow retrying
    throw e
  })
  return loading
}

const [SPACE, SLASH, TAB, LINE] = [...' /\t\n'].map((c) => c.charCodeAt(0))
/**
 * Makes a function that leaves only lower-case words with single spaces, and " / ", tabs and line ends, which separate things.
 * It works on character codes in one pass: regular expressions take seconds for the whole dictionary.
 */
function simplifier(change: (c: string) => string) {
  const known = new Uint16Array(65536)
  return (s: string) => {
    const out = new Uint16Array(s.length)
    let n = 0
    let gap = true // nothing or a space stands before this place
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i)
      if (code === TAB || code === LINE) {
        if (n && out[n - 1] === SPACE) n--
        out[n++] = code
        gap = true
        continue
      }
      if (code === SLASH && gap && s.charCodeAt(i + 1) === SPACE) {
        out[n++] = SLASH
        gap = false
        continue
      }
      const c = (known[code] ||= /[\p{L}\p{N}]/u.test(s[i]) ? change(s[i].toLowerCase()).charCodeAt(0) : SPACE)
      if (c !== SPACE || !gap) out[n++] = c
      gap = c === SPACE
    }
    return new TextDecoder('utf-16le').decode(out.subarray(0, n)).trimEnd()
  }
}
/** Pinyin within a meaning, as in 吃[chī]. */
const READING = /\[[^\]\n]*\]/g
/** Meanings joined by ";" are as good as separate ones. */
const split = (s: string) => s.replaceAll('; ', ' / ')
const spaced = simplifier((c) => c)
/** The same without Vietnamese accents. */
const fold = simplifier((c) => (c === 'đ' ? 'd' : c.normalize('NFD')[0]))
const letters = (s: string) => plain(s).replace(/[^a-z]/g, '')
const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('zh', { granularity: 'word' }) : null

type Lesson = { vi: string; folded: string }
/** Found once for every entry, because each search asks for all of them. */
const lessons = new Map<Entry, Lesson | null>()
/** Two readings of one character differ in the tone; in longer words the tones are only written differently. */
const soundOf = (word: string, pinyin: string) => ([...word].length === 1 ? pinyin.toLowerCase() : letters(pinyin))
/** The word of the HSK sets with its own meaning; null: they have this word with another sound; undefined: not there or not loaded. */
function lesson(e: Entry) {
  const word = WORDS.get(e.simp)
  if (!word) return undefined
  let known = lessons.get(e)
  if (known === undefined) {
    const vi = word.vi.replaceAll(', ', ' / ')
    known = soundOf(word.id, word.pinyin) === soundOf(e.simp, e.pinyin) ? { vi, folded: `/ ${fold(split(vi))} /` } : null
    lessons.set(e, known)
  }
  return known
}
/** What an entry means, beginning with the meaning that the HSK sets teach. */
export function meaningsOf(e: Entry) {
  const taught = lesson(e) && WORDS.get(e.simp)!.vi
  return taught ? [taught, ...e.senses.filter((s) => s !== taught)] : e.senses
}

/** Common words (in the HSK sets) first, then shorter ones and those of lower levels; proper names and character variants last. */
const rank = (e: Entry) =>
  (LEVEL_OF.has(e.simp) && lesson(e) !== null ? LEVEL_OF.get(e.simp)! / 4 : 10) + e.simp.length + (/^[A-ZĀÁǍÀĒÉĚÈ]/.test(e.pinyin) ? 20 : 0) + (/^(biến thể|họ |dạng cũ|dùng trong )/i.test(e.senses[0]) ? 20 : 0)
const sorted = (list: Entry[]) => list.sort((a, b) => rank(a) - rank(b))

/** How well meanings fit what was typed; 0 is best. main: without notes such as "(thông tục)", which are not the meaning itself. */
function fit(all: string, main: string, typed: string) {
  // What a word means first counts more than its rarer meanings
  const later = main.startsWith(`/ ${typed} `) ? 0 : 2.5
  // A whole sense, the beginning of one, a word inside, the beginning of a word (still typing)
  if (main.includes(`/ ${typed} /`)) return later
  if (main.includes(`/ ${typed} `)) return later + 3
  return all.includes(` ${typed} `) ? later + 6 : all.includes(` ${typed}`) ? later + 40 : Infinity
}

/** Words that mean q, best first. Without accents "cha" finds "chà" too, but after "cha"; accents that were typed must be right. */
function byMeaning(found: Entry[], q: string) {
  const typed = spaced(q)
  const plainQ = fold(q)
  const accents = plainQ !== typed
  const score = (raw: string, folded: string) => {
    // Most words only begin like this; reading them closely would take a second for short words
    if (!accents && !folded.includes(` ${typed} `)) return fit(folded, folded, typed) + 3
    if (!folded.includes(` ${plainQ}`)) return Infinity
    const noted = raw.includes('(')
    const read = (clean: (s: string) => string, text: string) => `/ ${clean(split(text.replace(READING, ' ')))} /`
    const main = noted ? raw.replace(/\([^()]*\)/g, ' ') : raw
    const exact = typed.includes(' ') || raw.toLowerCase().includes(typed) ? fit(read(spaced, raw), read(spaced, main), typed) : Infinity
    return accents ? exact : Math.min(exact, fit(folded, noted ? read(fold, main) : folded, typed) + 3)
  }
  const scored = found.flatMap((e) => {
    const taught = lesson(e)
    const best = Math.min(score(e.senses.join(' / '), e.vi), taught ? score(taught.vi, taught.folded) : Infinity)
    return best === Infinity ? [] : [{ e, score: rank(e) + best }]
  })
  return scored.sort((a, b) => a.score - b.score).map((x) => x.e)
}

/** The language that is typed: Chinese as characters or pinyin, or Vietnamese. */
export type From = 'zh' | 'vi'

export function search(all: Entry[], query: string, from: From, limit = 40): Entry[] {
  const q = query.trim().normalize('NFC')
  if (!q) return []
  const chinese = [...q].some(isHanzi)
  if (from === 'vi') {
    const inside = ` ${fold(q)}`
    return chinese || inside.length < 2 ? [] : byMeaning(all.filter((e) => e.vi.includes(inside) || (LEVEL_OF.has(e.simp) && lesson(e)?.folded.includes(inside))), q).slice(0, limit)
  }
  const exact: Entry[] = []
  const starts: Entry[] = []
  const others: Entry[] = []
  if (chinese) {
    for (const e of all) {
      const at = [e.simp.indexOf(q), e.trad.indexOf(q)]
      if (e.simp === q || e.trad === q) exact.push(e)
      else if (at.includes(0)) starts.push(e)
      else if (at[0] > 0 || at[1] > 0) others.push(e)
    }
    const found = [exact, starts, others].flatMap(sorted)
    if (found.length || !segmenter) return found.slice(0, limit)
    // Whole sentence: look up each word in it
    const parts = [...new Set(Array.from(segmenter.segment(q), (x) => x.segment).filter((x) => [...x].every(isHanzi)))]
    const words = new Map(parts.map((p) => [p, [] as Entry[]]))
    for (const e of all) (words.get(e.simp) ?? words.get(e.trad))?.push(e)
    return [...words.values()].flatMap((list) => sorted(list).slice(0, 1)).slice(0, limit)
  }
  const key = letters(q)
  const written = q.toLowerCase() // some words have no characters, such as 3C
  for (const e of all) {
    if ((key && e.key === key) || e.simp.toLowerCase() === written) exact.push(e)
    else if (key.length > 1 && e.key.startsWith(key)) starts.push(e)
  }
  // If the pinyin was typed with tone marks, prefer the exact tones
  const tone = q.toLowerCase().replace(/\s/g, '')
  const marked = /[\u0300-\u036f]/.test(tone.normalize('NFD'))
  const wrongTone = (e: Entry) => Number(marked && e.pinyin.toLowerCase().replace(/\s/g, '') !== tone)
  return [...sorted(exact).sort((x, y) => wrongTone(x) - wrongTone(y)), ...sorted(starts)].slice(0, limit)
}

export type Example = { zh: string; vi: string }
let corpus: Example[] | null = null
/** Example sentences taken from the app's vocabulary, lessons and scenarios. All levels must have loaded. */
export function examplesOf(word: string): Example[] {
  corpus ??= [
    ...[...WORDS.values()].map((w) => ({ zh: w.example, vi: w.exampleVi })),
    ...Object.values(TRANSCRIPTS).flat().filter((s) => s.vi).map((s) => ({ zh: s.hanzi, vi: s.vi })),
    ...SCENARIOS.flatMap((s) => s.turns.map((t) => ({ zh: t.say, vi: t.vi }))),
  ]
  const own = WORDS.get(word)
  const rest = corpus.filter((x) => x.zh.includes(word) && x.zh !== own?.example)
  return [...(own ? [{ zh: own.example, vi: own.exampleVi }] : []), ...rest].slice(0, 4)
}

// Hand-written synonyms and antonyms for common words
const SYNONYMS = `爱 喜欢|高兴 快乐 开心|漂亮 美丽 好看|说 讲|看 瞧|知道 了解 明白|懂 明白 理解|帮助 帮忙|饭店 餐厅 饭馆|宾馆 酒店 旅馆|公共汽车 公交车|出租车 的士|医生 大夫|妻子 太太 老婆|丈夫 先生 老公|东西 物品|觉得 认为 感觉|非常 很 十分 特别|也 还|常常 经常|现在 目前|开始 起始|准备 打算|生病 患病|旅游 旅行|工作 上班|便宜 廉价|累 疲劳|大家 各位|孩子 小孩 儿童|事情 事|时间 时候|电影 影片|介绍 推荐|休息 歇|一起 一块儿|再见 拜拜|谢谢 感谢|对不起 抱歉|爸爸 父亲|妈妈 母亲|前面 前边|后面 后边|晚上 夜晚|早上 早晨`.split('|').map((g) => g.split(' '))
const ANTONYMS = `大 小|多 少|好 坏|冷 热|上 下|前面 后面|左边 右边|高 低|长 短|快 慢|新 旧|贵 便宜|远 近|对 错|黑 白|买 卖|来 去|开 关|进 出|早上 晚上|开始 结束|有 没有|喜欢 讨厌|爱 恨|高兴 难过|漂亮 难看|忙 闲|累 轻松|晴 阴|男 女|老师 学生|问 回答|里 外|快乐 痛苦|先生 女士|记得 忘记|容易 难|安静 吵|干净 脏|胖 瘦|借 还|哭 笑`.split('|').map((g) => g.split(' '))
export const synonymsOf = (w: string) => [...new Set(SYNONYMS.filter((g) => g.includes(w)).flat())].filter((x) => x !== w)
export const antonymsOf = (w: string) => [...new Set(ANTONYMS.filter((g) => g.includes(w)).flat())].filter((x) => x !== w)
