import { countHanzi, LONGEST_ARTICLE, MOST_ARTICLES, MOST_TO_COMPARE, SaveArticle, textKey, type ArticleTopics, type FetchedPage, type ImportRef, type Rights, type SameTexts, type Topic } from '@schinese/shared'
import { ApiFailure, explainFailure } from '../api'
import { locale } from '../i18n'
import { newId } from '../sync'
import { addPinyin, clean, decode, parseArticle, readArticle, splitChinese, splitVietnamese, suggestLevel, toSentence, type Line } from './article-text'
import { guessColumns, levelOf, parseCsv, topicOf, type Columns, type Row } from './csv'
import { readDocx } from './docx'
import { readPage } from './page-text'
import { readPdf } from './pdf'

/** A Word file or a PDF may hold pictures, and a table many articles. */
const LARGEST_FILE = 20_000_000
/** Many times the longest article with its translation. */
const LARGEST_TEXT = 1_000_000

type Note = { text: string; item?: string }
/** A file that was chosen, or a page that was fetched. Articles get their ids here, so that sending one twice does not make two. */
export type Source = { id: string; name: string } & (
  | { kind: 'text'; title: string; text: string; notes?: Note[]; /** Of a page. */ source?: string; sourceUrl?: string }
  | { kind: 'table'; rows: Row[]; ids: string[]; header: boolean; columns: Columns }
  | { kind: 'problem'; problem: string })

/** Reads a file in the browser; nothing of it is sent. */
export async function readSource(file: File): Promise<Source> {
  const is = { id: newId(), name: clean(file.name).slice(0, 200) }
  const problem = (problem: string): Source => ({ ...is, kind: 'problem', problem })
  const ending = file.name.toLowerCase().match(/\.[^.]*$/)?.[0] ?? ''
  if (ending === '.doc') return problem('Đây là file Word kiểu cũ. Hãy mở bằng Word và lưu thành .docx.')
  if (ending === '.xls' || ending === '.xlsx') return problem('Hãy lưu bảng tính thành file CSV rồi tải lên.')
  if (!['.txt', '.md', '.markdown', '.docx', '.pdf', '.csv', '.tsv'].includes(ending)) return problem('Chỉ đọc được file .txt, .md, .docx, .pdf và .csv.')
  const table = ending === '.csv' || ending === '.tsv'
  if (file.size > (table || ending === '.docx' || ending === '.pdf' ? LARGEST_FILE : LARGEST_TEXT)) return problem('File quá lớn.')
  const bytes = await file.arrayBuffer().then((b) => new Uint8Array(b), () => null)
  if (!bytes) return problem('Không đọc được file này.')

  try {
    if (ending === '.docx') {
      const read = await readDocx(file.name, bytes)
      return read ? { ...is, kind: 'text', ...read } : problem('Không đọc được file này. Hãy mở bằng Word và lưu lại thành .docx.')
    }
    if (ending === '.pdf') {
      const read = await readPdf(file.name, bytes)
      if ('problem' in read) return problem(read.problem)
      const { title, text, pinyin, empty } = read
      const notes: Note[] = pinyin ? [PINYIN] : []
      if (empty.length) notes.push({ text: 'Có trang không có chữ, có lẽ là ảnh. Trang số:', item: empty.join(', ') })
      return { ...is, kind: 'text', title, text, notes }
    }
  } catch {
    // What opens them is loaded only now
    return problem('Chưa tải được phần đọc file này. Kiểm tra mạng rồi chọn lại file.')
  }
  const text = decode(bytes)
  if (text === null) return problem('Không đọc được file này.')
  if (!table) return { ...is, kind: 'text', ...readArticle(file.name, text) }
  // One more for the names of the columns, and one to see that there are too many
  const rows = parseCsv(text, MOST_ARTICLES + 2)
  if (!rows.length) return problem('File này không có dòng nào.')
  const guess = guessColumns(rows)
  if (rows.length - Number(guess.header) > MOST_ARTICLES) return problem(`File có hơn ${MOST_ARTICLES} dòng. Hãy chia thành nhiều file, mỗi lượt tải một file.`)
  return { ...is, kind: 'table', rows, ids: rows.map(newId), ...guess }
}

const PINYIN: Note = { text: 'Các dòng phiên âm được bỏ qua, vì máy tự tạo phiên âm.' }

/** The article of a page that the server fetched; null if there is none. */
export function pageSource(page: FetchedPage): Source | null {
  const read = readPage(page)
  return read && {
    id: newId(), name: clean(page.url.replace(/^https?:\/\//, '')).slice(0, 200), kind: 'text', ...read, sourceUrl: page.url,
    notes: [{ text: 'Máy tự tìm phần bài trong trang. Hãy xem trước, vì có thể thừa hoặc thiếu đoạn.' }],
  }
}

/** An article that a file holds. */
export type Found = {
  id: string
  file: string
  /** Its row in a table. */
  row: number | null
  title: string
  lines: Line[]
  /** See textKey(). */
  key: string
  topics: ArticleTopics | null
  level: number | null
  source: string
  sourceUrl: string
  /** Why it cannot be uploaded. */
  problem: string | null
  /** What would not come along, or not as expected; item is what stands in the file. */
  notes: Note[]
}

/** Puts a translation from a column of its own below the sentences it belongs to. fits: false if that cannot be told. */
export function interleave(zh: string, vi: string): { text: string; fits: boolean } {
  const [above, below] = [zh, vi].map((s) => s.split(/\r\n?|\n/).map(clean).filter(Boolean))
  if (!below.length) return { text: zh, fits: true }
  const pair = (a: string[], b: string[]) => a.map((s, i) => `${s}\n${b[i]}`)
  if (above.length === below.length) return { text: pair(above, below).join('\n'), fits: true }
  const parts = above.map(splitChinese)
  const all = below.flatMap(splitVietnamese)
  if (parts.flat().length !== all.length) return { text: zh, fits: false }
  let at = 0
  return { text: parts.map((p) => pair(p, all.slice(at, (at += p.length))).join('\n')).join('\n\n'), fits: true }
}

const NOTHING = { row: null, topics: null, level: null, source: '', sourceUrl: '' }
/** What the server would say about it, as far as that can be told without pinyin. */
function problemOf(a: Omit<Found, 'problem' | 'key'>): string | null {
  if (!a.lines.length) return 'Không có chữ Hán nào.'
  const count = a.lines.reduce((n, l) => n + countHanzi(l.hanzi), 0)
  if (count > LONGEST_ARTICLE) return `Bài có ${count.toLocaleString(locale)} chữ Hán, tối đa ${LONGEST_ARTICLE.toLocaleString(locale)}.`
  if (a.title.length > 200) return 'Tiêu đề dài quá 200 ký tự.'
  if (a.source.length > 300) return 'Nguồn dài quá 300 ký tự.'
  const body = SaveArticle.safeParse({ ...bodyOf(a, { source: '', sourceUrl: '', rights: null }), sentences: a.lines.map((l) => ({ ...toSentence(l), pinyin: Array(countHanzi(l.hanzi)).fill('a') })) })
  return body.success ? null : explainFailure(invalid(body.error))
}
const invalid = (e: { issues: { path: PropertyKey[] }[] }) => new ApiFailure('invalid_input', e.issues.map((i) => String(i.path[0])))

function found(a: Omit<Found, 'problem' | 'key' | 'lines'>, text: string): Found {
  const { lines, lost, whole, pinyin } = parseArticle(text)
  const notes = [...a.notes]
  if (lost.length) notes.push({ text: 'Bị bỏ, vì không nằm dưới câu tiếng Trung nào:', item: lost.slice(0, 3).join(' / ') + (lost.length > 3 ? ' …' : '') })
  if (whole) notes.push({ text: `${whole} đoạn được giữ nguyên, vì số câu tiếng Trung và tiếng Việt khác nhau.` })
  if (pinyin && !notes.includes(PINYIN)) notes.push(PINYIN)
  const all = { ...a, lines, notes }
  return { ...all, key: textKey(lines), problem: problemOf(all) }
}

/** The articles of a file, with everything that is wrong with them. One that is broken does not touch the others. */
export function articlesOf(source: Source, topics: Topic[]): Found[] {
  if (source.kind === 'problem') return []
  if (source.kind === 'text') {
    const { id, name, title, notes = [], source: from = '', sourceUrl = '' } = source
    return [found({ ...NOTHING, id, file: name, title, notes, source: from, sourceUrl }, source.text)]
  }
  const { rows, ids, header, columns, name } = source
  // The first row with cells; broken ones above it are shown as such
  const names = header ? rows.find((r) => !r.broken) : undefined
  return rows.flatMap((row, i): Found[] => {
    if (row === names) return []
    const is = { ...NOTHING, id: ids[i], file: name, row: row.number, notes: [] as Found['notes'] }
    const broken = (title: string, problem: string): Found[] => [{ ...is, title, lines: [], key: '', problem }]
    if (row.broken) return broken('', 'Dấu ngoặc kép của dòng này không khớp nên không tách được cột.')
    const cell = (at: number | null) => (at === null ? '' : row.cells[at] ?? '')
    const title = clean(cell(columns.title))
    if (names && row.cells.slice(names.cells.length).some((c) => c.trim())) return broken(title.slice(0, 200), 'Dòng này có nhiều cột hơn dòng tên cột. Nội dung có dấu phẩy cần đặt trong ngoặc kép.')
    const { text, fits } = interleave(cell(columns.text), cell(columns.translation))
    if (!fits) is.notes.push({ text: 'Bản dịch không được dùng, vì số dòng và số câu khác với bài tiếng Trung.' })
    const [topic, level] = [clean(cell(columns.topic)), clean(cell(columns.level))]
    const main = topic ? topicOf(topic, topics) : null
    if (topic && !main) is.notes.push({ text: 'Không có chủ đề này, nên để máy chọn:', item: topic.slice(0, 40) })
    if (level && !levelOf(level)) is.notes.push({ text: 'Không hiểu cấp độ này, nên để máy chọn:', item: level.slice(0, 40) })
    return [found({
      ...is, title, topics: main ? { main, more: [] } : null, level: level ? levelOf(level) : null, source: clean(cell(columns.source)), sourceUrl: clean(cell(columns.sourceUrl)),
    }, text)]
  })
}

/** Counts for every article of an upload that does not name its own source. */
export type Common = { source: string; sourceUrl: string; rights: Rights | null }
const bodyOf = (a: Pick<Found, 'title' | 'topics' | 'level' | 'source' | 'sourceUrl'>, common: Common) => ({
  version: 0, title: a.title, topics: a.topics, level: a.level, levelBy: a.level ? 'person' : 'rules', rights: common.rights,
  // A link belongs to the source beside it
  ...(a.source || a.sourceUrl ? { source: a.source, sourceUrl: a.sourceUrl } : { source: clean(common.source), sourceUrl: clean(common.sourceUrl) }),
})

/** What is sent for an article. Fails with the reason if the server would refuse it. */
export async function buildArticle(a: Found, common: Common, upload: ImportRef): Promise<SaveArticle> {
  const lines = await addPinyin(a.lines)
  const level = a.level ?? suggestLevel(lines)?.level ?? null
  const body = SaveArticle.safeParse({ ...bodyOf(a, common), level, sentences: lines.map(toSentence), import: upload })
  if (!body.success) throw invalid(body.error)
  return body.data
}

/** Asks for texts in parts that the server accepts. */
export async function compareTexts(keys: string[], ask: (texts: string[]) => Promise<SameTexts>) {
  const parts: string[][] = []
  let size = Infinity
  for (const key of keys) {
    if (size + key.length > MOST_TO_COMPARE || parts.at(-1)!.length === MOST_ARTICLES) {
      parts.push([])
      size = 0
    }
    parts.at(-1)!.push(key)
    size += key.length
  }
  const same = new Map<string, SameTexts['items'][number]>()
  for (const part of parts) (await ask(part)).items.forEach((item, i) => same.set(part[i], item))
  return same
}

/** For PickMenu: a column by its name, or by what stands in it. */
export function columnsOf({ rows, header }: Extract<Source, { kind: 'table' }>) {
  const whole = rows.filter((r) => !r.broken)
  const width = Math.max(0, ...(header ? whole.slice(0, 1) : whole).map((r) => r.cells.length))
  return Array.from({ length: width }, (_, i) => ({
    letter: i < 26 ? String.fromCharCode(65 + i) : String(i + 1),
    sample: clean((whole.find((r) => r.cells[i]?.trim())?.cells[i] ?? '').slice(0, 60)),
  }))
}
