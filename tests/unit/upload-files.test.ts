import { describe, expect, it } from 'vitest'
import { allTopics, SaveArticle } from '../../shared/src'
import { guessColumns, levelOf, parseCsv, topicOf } from '../../src/admin/csv'
import { articlesOf, buildArticle, compareTexts, interleave, readSource, type Found } from '../../src/admin/upload-files'

const TOPICS = allTopics([])
const cells = (text: string) => parseCsv(text, 300).map((r) => (r.broken ? null : r.cells))
const file = (name: string, text: string) => new File([text], name)
const read = async (text: string, name = 'a.csv') => articlesOf(await readSource(file(name, text)), TOPICS)
const problemOf = async (f: File) => { const s = await readSource(f); return s.kind === 'problem' ? s.problem : null }
const short = (a: Found) => [a.row, a.title, a.lines.map((l) => [l.hanzi, l.vi])]

describe('parseCsv', () => {
  it('reads commas, line breaks and quotation marks inside of cells', () => {
    expect(cells('a,b\r\n"一，\r\n二","他说""好""。"\r\n\r\nc,"d"')).toEqual([['a', 'b'], ['一，\r\n二', '他说"好"。'], ['c', 'd']])
    expect(cells('他说"好",b\n"",""\n , "x" ')).toEqual([['他说"好"', 'b'], [' ', 'x']])
  })
  it('finds out how columns are separated', () => {
    expect(cells('a;b;c\n"x;y";"1,2";z')).toEqual([['a', 'b', 'c'], ['x;y', '1,2', 'z']])
    expect(cells('a\tb\n一，二\t三')).toEqual([['a', 'b'], ['一，二', '三']])
    expect(cells('一\n二')).toEqual([['一'], ['二']])
  })
  it('counts rows like a spreadsheet and gives up only the row that is broken', () => {
    const rows = parseCsv('标题,正文\n一,"你好。\n再见。"\n\n二,"没有结束\n三,"你好。"\n四,"他说"好"了。"\n五,"最后', 300)
    expect(rows.map((r) => [r.number, r.broken ?? false])).toEqual([[1, false], [2, false], [4, true], [5, false], [6, true], [7, true]])
    expect(rows[3].cells).toEqual(['三', '你好。'])
  })
  it('stops after enough rows, and is quick with strange files', () => {
    expect(parseCsv('a\n'.repeat(50), 7)).toHaveLength(7)
    const start = performance.now()
    for (const s of ['"', '",', '""",', '"\n', ',', '\n']) parseCsv(s.repeat(100_000), 202)
    expect(performance.now() - start).toBeLessThan(3000)
  })
})

describe('columns', () => {
  const guess = (text: string) => guessColumns(parseCsv(text, 300))
  it('are known by their names in three languages', () => {
    expect(guess('Tiêu đề,Nội dung,Bản dịch,Cấp độ\n一,你好。,Xin chào.,HSK 1')).toMatchObject({ header: true, columns: { title: 0, text: 1, translation: 2, level: 3, source: null } })
    expect(guess('正文,标题,source_url\n你好。,一,')).toMatchObject({ header: true, columns: { title: 1, text: 0, sourceUrl: 2 } })
  })
  it('or else by what stands in them', () => {
    expect(guess('1,足球,我们去踢足球。很高兴。,Chúng tôi đi đá bóng. Rất vui.\n2,你好,你好！我叫小明。,Xin chào! Tôi là Tiểu Minh.')).toMatchObject({ header: false, columns: { title: 1, text: 2, translation: 3 } })
    expect(guess('a,b\n1,2')).toMatchObject({ header: false, columns: { title: null, text: null, translation: null } })
  })
  it('hold levels and topics as people write them', () => {
    expect(['HSK 3', 'hsk3', '３', '7-9', 'HSK 8', '4级', 'khó', '', '12'].map(levelOf)).toEqual([3, 3, 3, 7, 7, 4, null, null, null])
    const topics = TOPICS.map((t) => (t.slug === 'food' ? { ...t, mergedInto: 'health' as const } : t.slug === 'city' ? { ...t, hidden: true } : t))
    expect(['sports', 'Thể thao', '体育', 'THE THAO', 'food', 'city', 'xyz'].map((c) => topicOf(c, topics))).toEqual(['sports', 'sports', 'sports', 'sports', 'health', null, null])
  })
})

describe('interleave', () => {
  const pairs = (zh: string, vi: string) => interleave(zh, vi)
  it('pairs lines, or else sentences, and says when neither fits', () => {
    expect(pairs('你好！再见。\n好。', 'Xin chào! Tạm biệt.\n\nTốt.')).toEqual({ text: '你好！再见。\nXin chào! Tạm biệt.\n好。\nTốt.', fits: true })
    expect(pairs('你好！\n好。再见。', 'Xin chào! Tốt. Tạm biệt.')).toEqual({ text: '你好！\nXin chào!\n\n好。\nTốt.\n再见。\nTạm biệt.', fits: true })
    expect(pairs('你好！\n好。再见。', 'Xin chào!')).toEqual({ text: '你好！\n好。再见。', fits: false })
    expect(pairs('你好！', ' ')).toEqual({ text: '你好！', fits: true })
  })
})

describe('articles of a file', () => {
  it('come from each row, and a broken one does not stop the others', async () => {
    const all = await read('标题,正文,译文,主题,HSK,来源,链接\n一,你好！我叫小明。,Xin chào! Tôi là Tiểu Minh.,体育,3,书,https://a.b\n二,"没有。\n好。",Không có.,?,khó,,\n三,,x\n四,"没有结束\n五,一,二,三,四,五,六,七\n六,你好。,,,,,a.b\n七,再见。')
    expect(all.map((a) => [a.row, a.title, !!a.problem])).toEqual([[2, '一', false], [3, '二', false], [4, '三', true], [5, '', true], [6, '五', true], [7, '六', true], [8, '七', false]])
    expect(all[0]).toMatchObject({ topics: { main: 'sports', more: [] }, level: 3, source: '书', sourceUrl: 'https://a.b', notes: [] })
    expect(short(all[0])).toEqual([2, '一', [['你好！', 'Xin chào!'], ['我叫小明。', 'Tôi là Tiểu Minh.']]])
    expect(all[1].notes.map((n) => n.item)).toEqual([undefined, '?', 'khó'])
    expect(all[1].lines[0].vi).toBe('')
    expect(new Set(all.map((a) => a.id)).size).toBe(all.length)
  })
  it('say what is too long', async () => {
    expect((await read(`标题,正文\n一,${'好。'.repeat(10_001)}\n二,${'好'.repeat(2001)}\n${'三'.repeat(201)},好。\n四,${'好。'.repeat(2001)}\n五,好。`)).map((a) => !!a.problem)).toEqual([true, true, true, true, false])
  })
  it('are at most 200 in a table', async () => {
    const rows = (n: number) => `标题,正文\n${'一,你好。\n'.repeat(n)}`
    expect(await read(rows(200))).toHaveLength(200)
    expect(await problemOf(file('a.csv', rows(201)))).toContain('200')
    expect(await problemOf(file('a.csv', rows(201).slice(rows(0).length)))).toContain('200')
  })
  it('come whole from a text file, and other files are refused with a reason', async () => {
    expect((await read('我的家\n我家有四口人。\nNhà tôi có bốn người.', 'a.txt')).map(short)).toEqual([[null, '我的家', [['我家有四口人。', 'Nhà tôi có bốn người.']]]])
    for (const name of ['a.doc', 'a.pdf', 'a.xlsx', 'a.png', 'a']) expect(await problemOf(file(name, 'x')), name).toBeTruthy()
    expect(await problemOf(file('a.csv', '\n\n'))).toBeTruthy()
    expect(await problemOf(file('a.docx', 'no zip'))).toBeTruthy()
  // The PDF loads all of pdf.js, which takes seconds on a busy computer
  }, 30_000)
})

it('an article takes the common source only if it has none of its own', async () => {
  const common = { source: 'SCHINESE', sourceUrl: 'https://s.ch', rights: 'own' as const }
  const upload = { id: '00000000-0000-4000-8000-000000000001', name: 'a.csv' }
  const all = await read('标题,正文,来源\n一,你好！,书\n二,我爱你。,')
  const [one, two] = await Promise.all(all.map((a) => buildArticle(a, common, upload)))
  expect(one).toEqual(SaveArticle.parse({ version: 0, title: '一', sentences: [{ hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: '' }], topics: null, level: 1, levelBy: 'rules', source: '书', sourceUrl: '', rights: 'own', import: upload }))
  expect(two).toMatchObject(common)
  await expect(buildArticle(all[1], { ...common, sourceUrl: 'a.b' }, upload)).rejects.toMatchObject({ code: 'invalid_input', fields: ['sourceUrl'] })
})

it('texts are compared in parts that the server accepts', async () => {
  const asked: number[] = []
  const keys = [...Array.from({ length: 250 }, (_, i) => `字${i}`), ...Array.from({ length: 30 }, (_, i) => `${i}${'字'.repeat(9_990)}`)]
  const same = await compareTexts(keys, async (texts) => {
    asked.push(texts.length)
    expect(JSON.stringify({ texts }).length).toBeLessThan(250_000)
    return { items: texts.map((t) => (t === '字7' ? { id: 'x', title: 'y' } : null)) }
  })
  expect(asked.reduce((n, k) => n + k, 0)).toBe(280)
  expect(Math.max(...asked)).toBeLessThanOrEqual(200)
  expect([same.size, same.get('字7'), same.get('字8')]).toEqual([280, { id: 'x', title: 'y' }, null])
  expect(await compareTexts([], () => Promise.reject(new Error('nothing to ask')))).toEqual(new Map())
})
