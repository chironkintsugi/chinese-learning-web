import { hasHanzi, isPinyin, isTranslation, wideEnd, wideStart, withoutGaps } from './article-text'

/** As pdf.js finds it: text at a place, with no word about lines or paragraphs. */
export type Piece = { str: string; transform: number[]; width: number; height: number; fontName: string }
export type PdfPage = { pieces: Piece[]; /** Names of the fonts that write from top to bottom. */ vertical: Set<string> }

/** A line of a page. from, to and at are counted in the direction of the text, so that turned pages need no thought. */
type Row = { page: number; text: string; from: number; to: number; at: number; size: number }

/** Parts of characters that fonts use for the characters themselves; they look the same and are not the same. */
const RADICALS = Object.fromEntries((
  '⺟母⺠民⻁虎⻄西⻅见⻆角⻉贝⻋车⻓长⻔门⻘青⻙韦⻚页⻛风⻜飞⻝食⻢马⻣骨⻤鬼⻥鱼⻦鸟⻨麦⻩黄⻬齐⻮齿⻰龙⻳龟︐，︑、︒。︓：︔；︕！︖？︵（︶）︹〔︺〕︽《︾》︿〈﹀〉﹁「﹂」﹃『﹄』︙…︱—'
).match(/../gu)!.map(([a, b]) => [a, b]))
const plainChars = (s: string) => s.replace(/[\u2f00-\u2fdf\uf900-\ufaff]/g, (c) => c.normalize('NFKC')).replace(/[\u2e80-\u2eff\ufe10-\ufe4f]/g, (c) => RADICALS[c] ?? c)

/** So many lines are looked back for the one that a piece belongs to: pinyin above characters comes in between. */
const LOOK_BACK = 4

function rowsOf({ pieces, vertical }: PdfPage, page: number): Row[] {
  type Part = { text: string; from: number; to: number }
  const rows: (Omit<Row, 'text' | 'page'> & { parts: Part[] })[] = []
  for (const { str, transform: [a, b, c, d, x, y], width, height, fontName } of pieces) {
    const text = plainChars(str)
    const size = Math.hypot(c, d) || height
    if (!text.trim() || !size) continue
    const down = vertical.has(fontName)
    const turn = Math.hypot(a, b) || 1
    const from = down ? -y : (x * a + y * b) / turn
    const at = down ? -x : (x * b - y * a) / turn
    const to = from + (down ? height : width)
    const row = rows.slice(-LOOK_BACK).reverse().find((r) => {
      const gap = Math.max(from - r.to, r.from - to)
      // A cell with the translation stands closer than the next column of a text
      const other = hasHanzi(text) !== hasHanzi(r.parts.at(-1)!.text)
      return Math.abs(r.at - at) < Math.max(r.size, size) / 2 && gap < size * (other ? 0.8 : 2.5)
    })
    if (!row) {
      rows.push({ parts: [{ text, from, to }], from, to, at, size })
      continue
    }
    // Some programs write a text twice to make it bold
    if (row.parts.some((p) => p.text === text && Math.abs(p.from - from) < size * 0.3)) continue
    row.parts.push({ text, from, to })
    if (size > row.size) Object.assign(row, { size, at })
    row.from = Math.min(row.from, from)
    row.to = Math.max(row.to, to)
  }
  return rows.map(({ parts, ...row }) => {
    parts.sort((a, b) => a.from - b.from)
    const space = (gap: number) => (gap > row.size * 0.9 ? '  ' : gap > row.size * 0.2 ? ' ' : '')
    return { ...row, page, text: withoutGaps(parts.map((p, i) => (i ? space(p.from - parts[i - 1].to) : '') + p.text).join('')) }
  })
}

const PAGE_NUMBER = /^[-–—·.|~]*(?:第|trang|page|p\.)?\d{1,4}[页頁]?(?:(?:[/,，]|共|of)+\d{1,4}[页頁]?)?[-–—·.|~]*$/i
const withoutSpaces = (s: string) => s.replace(/\s/g, '')

/** Without page numbers, and without what stands at the same edge of several pages. */
function withoutEdges(pages: Row[][]): Row[][] {
  const edges = pages.map((rows) => {
    const sorted = [...rows].sort((a, b) => a.at - b.at)
    return new Set([...sorted.slice(0, 2), ...sorted.slice(-2)])
  })
  const key = (r: Row) => withoutSpaces(r.text).replace(/\d+/g, '#')
  const often = (r: Row) => {
    const n = edges.filter((rows) => [...rows].some((o) => key(o) === key(r) && Math.abs(o.at - r.at) < r.size && Math.abs(o.size - r.size) < 1)).length
    return n > 1 && n >= pages.length / 3
  }
  return pages.map((rows, i) => {
    const [top, bottom] = [Math.min(...rows.map((r) => r.at)), Math.max(...rows.map((r) => r.at))]
    return rows.filter((r) => !(edges[i].has(r) && often(r)) && !((r.at === top || r.at === bottom) && PAGE_NUMBER.test(withoutSpaces(r.text))))
  })
}

/** Letters that Vietnamese has and pinyin has not, with their marks apart. */
const VIETNAMESE = /đ|[\u0303\u0306\u0309\u031b\u0323]|[aeo]\u0302/iu
/** Pinyin above characters: small, and close to the line below it. Not every such line has a letter that only pinyin has. */
const isAbove = (r: Row, rows: Row[]) => !hasHanzi(r.text) && /\p{L}/u.test(r.text) && !VIETNAMESE.test(r.text.normalize('NFD')) && rows.some((l) =>
  hasHanzi(l.text) && r.size <= l.size * 0.7 && l.at > r.at && l.at - r.at < l.size * 1.5 && l.from < r.to && r.from < l.to)

type Kind = 'zh' | 'vi' | null
const kindOf = (text: string): Kind => (!/\p{L}/u.test(text) ? null : isTranslation(text) ? 'vi' : 'zh')
const ENDED = /[。！？!?.…：:；;][”’"'」』）)》】]*$/u
const SPEAKER = /^\S{1,6}[：:]/u

const sameSize = (a: Row, b: Row) => Math.abs(a.size - b.size) <= Math.max(a.size, b.size) * 0.15
/** So many lines above and below tell where a column ends. Not all of them: a text that flows around a picture gets wider below it. */
const NEARBY = 4
/** The edges of the column around a line, and how many other lines end where this one does. */
function columnOf(r: Row, rows: Row[]) {
  const at = rows.indexOf(r)
  const isOther = (o: Row) => Math.abs(o.from - r.from) >= r.size * 3 || !sameSize(o, r)
  let [first, last] = [at, at]
  while (first > Math.max(0, at - NEARBY) && !isOther(rows[first - 1])) first--
  while (last < Math.min(rows.length - 1, at + NEARBY) && !isOther(rows[last + 1])) last++
  const same = rows.slice(first, last + 1)
  return { left: Math.min(...same.map((o) => o.from)), right: Math.max(...same.map((o) => o.to)), alike: same.filter((o) => o !== r && Math.abs(o.to - r.to) < r.size * 1.5).length }
}

/** Whether a line goes on in the next one, or a new paragraph begins there. far: there is more space between them than elsewhere. */
function goesOn(a: Row, b: Row, pages: Row[][], far: boolean) {
  const [one, two] = [kindOf(a.text), kindOf(b.text)]
  if (far || (one && two && one !== two) || !sameSize(a, b)) return false
  const column = columnOf(a, pages[a.page])
  // It was not broken for lack of space if the next word would have fitted
  const word = (two ?? one) === 'vi' ? b.text.split(' ')[0].length * 0.6 + 0.5 : 2.2
  const reaches = column.right - a.to < word * a.size
  const length = (a.to - a.from) / a.size
  if (length < 10) return false // lines of a poem
  if (!ENDED.test(a.text)) return column.alike > 1 || (reaches && (column.alike > 0 || length >= 18))
  return reaches && column.alike > 0 && !SPEAKER.test(b.text) && b.from - columnOf(b, pages[b.page]).left < b.size * 1.2
}

const middle = (all: number[], part: number) => [...all].sort((a, b) => a - b)[Math.floor(all.length * part)] ?? 0

export type PdfText = {
  /** A line for each paragraph, as parseArticle() expects it. */
  text: string
  /** The first line is larger than the rest. */
  heading: boolean
  /** Lines of pinyin that were left out. */
  pinyin: number
  /** Numbers of the pages without text. */
  empty: number[]
  /** The file does not say which characters its shapes are. */
  garbled: boolean
}

/** Puts the text of a PDF together again, which knows only where each piece stands. */
export function textOfPdf(source: PdfPage[]): PdfText {
  const pages = withoutEdges(source.map(rowsOf))
  const empty = pages.flatMap((rows, i) => (rows.length ? [] : [i + 1]))
  const all = pages.flat().map((r) => r.text).join('')
  const garbled = (all.match(/[\p{Co}\p{Cn}\p{Cc}\ufffd]/gu)?.length ?? 0) > all.length / 10
  const kept = pages.map((rows) => rows.filter((r) => !isPinyin(r.text) && !isAbove(r, rows)))
  const rows = kept.flat()
  const pinyin = pages.flat().length - rows.length

  /** From each line to the one above it, in heights of a character; null at the top of a column. */
  const gaps = rows.map((b, i) => {
    const a = rows[i - 1]
    return a && a.page === b.page && b.at > a.at ? (b.at - a.at) / Math.max(a.size, b.size) : null
  })
  const usual = middle(gaps.flatMap((gap) => gap ?? []), 0.25)
  /** More space than between the lines around it: each text of a page may have its own. */
  const isFar = (i: number) => {
    const around = [gaps[i - 1], gaps[i + 1]].flatMap((gap) => gap ?? [])
    return (gaps[i] ?? 0) > Math.max(1, around.length ? Math.min(...around) : usual) * 1.45
  }
  const paragraphs: { text: string; far: boolean; size: number }[] = []
  for (const [i, row] of rows.entries()) {
    const far = isFar(i)
    if (i && goesOn(rows[i - 1], row, kept, far)) {
      const last = paragraphs.at(-1)!
      last.text += (wideEnd.test(last.text) || wideStart.test(row.text) ? '' : ' ') + row.text
    } else paragraphs.push({ text: row.text, far, size: row.size })
  }
  // An empty line keeps a text and its translation together; without translations every line is a paragraph anyway
  const translated = paragraphs.some((p) => kindOf(p.text) === 'vi')
  return {
    text: paragraphs.map((p) => (p.far && translated ? '\n' : '') + p.text).join('\n'),
    heading: paragraphs.length > 1 && paragraphs[0].size > middle(rows.map((r) => r.size), 0.5) * 1.15,
    pinyin, empty, garbled,
  }
}
