import { allTopics, countHanzi } from '@schinese/shared'
import { plain } from '../words'
import { hasHanzi, isTitle } from './article-text'

/** A row of a table. number counts as a spreadsheet does, from 1 and with empty rows. broken: its quotation marks do not fit. */
export type Row = { number: number; cells: string[]; broken?: true }

function rowsOf(text: string, mark: string, most: number): Row[] {
  const rows: Row[] = []
  const lineEnd = (from: number) => {
    const end = text.slice(from).search(/[\r\n]/)
    return end < 0 ? text.length : from + end
  }
  const pastBreak = (at: number) => at + (text.startsWith('\r\n', at) ? 2 : 1)
  let at = 0
  for (let number = 1; at < text.length && rows.length < most; number++) {
    const start = at
    const cells: string[] = []
    let broken = false
    for (;;) {
      const quote = /^ *"/.exec(text.slice(at, at + 20))
      if (quote) {
        at += quote[0].length
        let cell = ''
        for (;;) {
          const end = text.indexOf('"', at)
          if (end < 0) {
            broken = true
            break
          }
          cell += text.slice(at, end)
          at = end + 1
          if (text[at] !== '"') break
          cell += '"'
          at++
        }
        while (text[at] === ' ') at++
        broken ||= at < text.length && ![mark, '\r', '\n'].includes(text[at])
        cells.push(cell)
      } else {
        const from = at
        while (at < text.length && text[at] !== mark && text[at] !== '\r' && text[at] !== '\n') at++
        cells.push(text.slice(from, at))
      }
      if (broken || text[at] !== mark) break
      at++
    }
    // Only its own line is given up: a mark that is never closed would otherwise swallow all rows that follow
    if (broken) at = lineEnd(start)
    if (broken) rows.push({ number, cells: [text.slice(start, at)], broken })
    else if (cells.some((c) => c.trim())) rows.push({ number, cells })
    at = pastBreak(at)
  }
  return rows
}

/** The rows of a CSV file that are not empty, at most so many. Spreadsheets separate columns by commas, semicolons or tabs. */
export function parseCsv(text: string, most: number): Row[] {
  const width = (mark: string) => Math.max(0, ...rowsOf(text, mark, 5).map((r) => (r.broken ? 0 : r.cells.length)))
  const [mark] = [',', ';', '\t'].map((m) => [m, width(m)] as const).reduce((a, b) => (b[1] > a[1] ? b : a))
  return rowsOf(text, mark, most)
}

/** What a column can hold. */
export const FIELDS = ['title', 'text', 'translation', 'topic', 'level', 'source', 'sourceUrl'] as const
export type Field = (typeof FIELDS)[number]
/** The number of the column of each field; null: there is none. */
export type Columns = Record<Field, number | null>

/** As key() writes them. */
const NAMES: Record<Field, string[]> = {
  title: ['title', 'tieu de', 'ten bai', '标题', '题目', '篇名'],
  text: ['text', 'content', 'noi dung', 'bai doc', 'van ban', 'tieng trung', 'chu han', 'chinese', 'zh', '正文', '内容', '文章', '课文', '原文', '中文', '汉语'],
  translation: ['translation', 'ban dich', 'dich', 'dich nghia', 'tieng viet', 'vietnamese', 'vi', '译文', '翻译', '越南语', '越文'],
  topic: ['topic', 'chu de', '主题', '话题', 'category', '分类'],
  level: ['level', 'hsk', 'cap do', 'trinh do', 'cap do hsk', '级别', '等级', '难度'],
  source: ['source', 'nguon', '来源', '出处'],
  sourceUrl: ['url', 'link', 'source url', 'link nguon', 'link cua nguon', '链接', '网址', '来源链接'],
}
/** Without accents, because many people leave them out in the names of columns. */
const key = (s: string) => plain(s.replace(/[_\s:：]+/g, ' ').trim()).replaceAll('dd', 'd')

/** Whether the first row names the columns, and which is which: by these names, or else by what stands in them. */
export function guessColumns(rows: Row[]): { header: boolean; columns: Columns } {
  const first = rows.find((r) => !r.broken)?.cells.map(key) ?? []
  const columns = Object.fromEntries(FIELDS.map((f) => {
    const at = first.findIndex((c) => NAMES[f].includes(c))
    return [f, at < 0 ? null : at]
  })) as Columns
  const header = FIELDS.some((f) => columns[f] !== null)
  const some = rows.filter((r) => !r.broken).slice(header ? 1 : 0, 20)
  const free = () => first.map((_, i) => i).filter((i) => !FIELDS.some((f) => columns[f] === i))
  const best = (score: (cell: string) => number) => {
    const [top] = free().map((i) => ({ i, n: some.reduce((n, r) => n + score(r.cells[i] ?? ''), 0) })).sort((a, b) => b.n - a.n)
    return top && top.n > 0 ? top.i : null
  }
  columns.text ??= best(countHanzi)
  if (!header) {
    columns.title = best((c) => (isTitle(c) ? 1 : c.trim() ? -some.length : 0))
    columns.translation = best((c) => (hasHanzi(c) ? 0 : (c.normalize('NFD').match(/đ|[\u0300-\u036f]/giu) ?? []).length))
  }
  return { header, columns }
}

/** 1 to 6, and 7 for HSK 7 to 9; null: not understood. */
export function levelOf(cell: string): number | null {
  const n = cell.normalize('NFKC').trim().match(/^(?:hsk)?\s*([1-9])(?:\s*[-–~]\s*9)?\s*(?:级)?$/i)?.[1]
  return n ? Math.min(7, Number(n)) : null
}

/** A topic by its slug or by its name in one of both languages; null: there is none, or it is hidden. */
export function topicOf(cell: string, topics: ReturnType<typeof allTopics>) {
  const found = topics.find((t) => [t.slug, t.nameVi, t.nameZh].some((n) => key(n) === key(cell)))
  const now = found?.mergedInto ? topics.find((t) => t.slug === found.mergedInto) : found
  return now && !now.hidden ? now.slug : null
}
