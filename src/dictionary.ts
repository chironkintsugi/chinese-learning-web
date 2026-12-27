import { SCENARIOS } from './scenarios'
import { isHanzi } from './speech'
import { TRANSCRIPTS } from './transcripts'
import { LEVEL_OF, WORDS } from './vocab'
import { plain } from './words'

// Data: CVDICT by Phong Phan (CC BY-SA 4.0), converted to columns in public/cvdict.txt
export type Entry = { simp: string; trad: string; pinyin: string; senses: string[]; measures: string[]; key: string }

let loading: Promise<Entry[]> | null = null
export function loadDictionary(): Promise<Entry[]> {
  loading ??= fetch('/cvdict.txt').then(async (r) => {
    if (!r.ok) throw new Error(String(r.status))
    return (await r.text()).split('\n').map((line) => {
      const [simp, trad, pinyin, senses, cl] = line.split('\t')
      return { simp, trad, pinyin, senses: senses.split(' / '), measures: cl ? cl.split(' ') : [], key: letters(pinyin) }
    })
  }).catch((e) => {
    loading = null // allow retrying
    throw e
  })
  return loading
}

const letters = (s: string) => plain(s).replace(/[^a-z]/g, '')
const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('zh', { granularity: 'word' }) : null

/** Common words (in the HSK sets) first, then shorter ones; proper names and character variants last. */
const rank = (e: Entry) =>
  (LEVEL_OF.has(e.simp) || WORDS.has(e.simp) ? 0 : 10) + e.simp.length + (/^[A-ZĀÁǍÀĒÉĚÈ]/.test(e.pinyin) ? 20 : 0) + (/^(biến thể|họ |dạng cũ)/i.test(e.senses[0]) ? 20 : 0)
const sorted = (list: Entry[]) => list.sort((a, b) => rank(a) - rank(b))

export function search(all: Entry[], query: string, limit = 40): Entry[] {
  const q = query.trim()
  if (!q) return []
  if ([...q].some(isHanzi)) {
    const exact = sorted(all.filter((e) => e.simp === q || e.trad === q))
    const starts = sorted(all.filter((e) => e.simp !== q && e.trad !== q && (e.simp.startsWith(q) || e.trad.startsWith(q))))
    const inside = starts.length < limit ? sorted(all.filter((e) => e.simp.indexOf(q) > 0 || e.trad.indexOf(q) > 0)) : []
    const found = [...exact, ...starts, ...inside]
    if (found.length || !segmenter) return found.slice(0, limit)
    // Whole sentence: look up each word in it
    const parts = [...new Set(Array.from(segmenter.segment(q), (x) => x.segment).filter((x) => [...x].every(isHanzi)))]
    return parts.flatMap((p) => sorted(all.filter((e) => e.simp === p || e.trad === p)).slice(0, 1)).slice(0, limit)
  }
  const key = letters(q)
  const low = q.toLowerCase()
  const exact = key ? sorted(all.filter((e) => e.key === key)) : []
  const meaning = sorted(all.filter((e) => e.senses.some((s) => s.toLowerCase() === low)))
  const starts = key.length > 1 ? sorted(all.filter((e) => e.key !== key && e.key.startsWith(key))) : []
  const loose = low.length > 2 ? sorted(all.filter((e) => e.senses.some((s) => s.toLowerCase().startsWith(low)))) : []
  // If the pinyin was typed with tone marks, prefer the exact tones
  const tone = q.toLowerCase().replace(/\s/g, '')
  exact.sort((a, b) => Number(b.pinyin.toLowerCase().replace(/\s/g, '') === tone) - Number(a.pinyin.toLowerCase().replace(/\s/g, '') === tone))
  // Has diacritics unique to Vietnamese: search by meaning first
  const vietnamese = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹãĩõũý]/i.test(q)
  return [...new Set(vietnamese ? [...meaning, ...loose, ...exact] : [...exact, ...meaning, ...starts, ...loose])].slice(0, limit)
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
