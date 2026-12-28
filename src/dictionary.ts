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
    const folded = fold(text).split('\n')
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
const spaced = simplifier((c) => c)
/** The same without Vietnamese accents. */
const fold = simplifier((c) => (c === 'đ' ? 'd' : c.normalize('NFD')[0]))
const letters = (s: string) => plain(s).replace(/[^a-z]/g, '')
const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('zh', { granularity: 'word' }) : null

/** Common words (in the HSK sets) first, then shorter ones and those of lower levels; proper names and character variants last. */
const rank = (e: Entry) =>
  (LEVEL_OF.has(e.simp) || WORDS.has(e.simp) ? (LEVEL_OF.get(e.simp) ?? 0) / 10 : 10) + e.simp.length + (/^[A-ZĀÁǍÀĒÉĚÈ]/.test(e.pinyin) ? 20 : 0) + (/^(biến thể|họ |dạng cũ)/i.test(e.senses[0]) ? 20 : 0)
const sorted = (list: Entry[]) => list.sort((a, b) => rank(a) - rank(b))

/** Words that mean q, best first. Accents count only if they were typed. */
function byMeaning(found: Entry[], q: string) {
  const typed = spaced(q)
  const accents = fold(q) !== typed
  const scored = found.flatMap((e) => {
    const text = accents ? `/ ${spaced(e.senses.join(' / '))} /` : e.vi
    // A whole sense, the beginning of one, a word inside, the beginning of a word (still typing)
    const how = [`/ ${typed} /`, `/ ${typed} `, ` ${typed} `, ` ${typed}`].findIndex((x) => text.includes(x))
    return how < 0 ? [] : [{ e, score: rank(e) + (how === 3 ? 40 : how * 3) }]
  })
  return scored.sort((a, b) => a.score - b.score).map((x) => x.e)
}

export function search(all: Entry[], query: string, limit = 40): Entry[] {
  const q = query.trim().normalize('NFC')
  if (!q) return []
  const exact: Entry[] = []
  const starts: Entry[] = []
  const others: Entry[] = []
  if ([...q].some(isHanzi)) {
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
  const inside = ` ${fold(q)}`
  const byVi = inside.length > 1
  for (const e of all) {
    if (key && e.key === key) exact.push(e)
    else if (key.length > 1 && e.key.startsWith(key)) starts.push(e)
    if (byVi && e.vi.includes(inside)) others.push(e)
  }
  // If the pinyin was typed with tone marks, prefer the exact tones
  const tone = q.toLowerCase().replace(/\s/g, '')
  const wrongTone = (e: Entry) => Number(e.pinyin.toLowerCase().replace(/\s/g, '') !== tone)
  const heard = sorted(exact).sort((a, b) => wrongTone(a) - wrongTone(b))
  const meaning = byMeaning(others, q)
  // Has diacritics unique to Vietnamese: search by meaning first
  const vietnamese = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹãĩõũý]/i.test(q)
  // Otherwise "tao" may be either, so the best of both come first
  return [...new Set(vietnamese ? [...meaning, ...heard] : [...heard.slice(0, HALF), ...meaning.slice(0, HALF), ...heard, ...sorted(starts), ...meaning])].slice(0, limit)
}
const HALF = 12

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
