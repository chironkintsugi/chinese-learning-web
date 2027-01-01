import { describe, expect, it } from 'vitest'
import { textOfPdf, type PdfPage, type Piece } from '../../src/admin/pdf-text'

/** A piece as pdf.js gives it: Chinese characters are as wide as they are high, others half of it. */
const at = (x: number, y: number, str: string, size = 12): Piece => ({
  str, transform: [size, 0, 0, size, x, y], height: size, fontName: 'f', width: [...str].reduce((n, c) => n + (/[\u2e80-\uffef“”]/.test(c) ? size : size / 2), 0),
})
const page = (...pieces: Piece[]): PdfPage => ({ pieces, vertical: new Set() })
/** Lines below each other. */
const lines = (texts: string[], x = 50, top = 700) => texts.map((t, i) => at(x, top - i * 20, t))
const read = (...pages: PdfPage[]) => textOfPdf(pages).text
/** 22 characters. */
const FULL = '我们一起学习中文每天都很高兴因为老师很好同学'

describe('lines of a PDF', () => {
  it('become paragraphs again', () => {
    const first = FULL.slice(2)
    expect(read(page(at(74, 700, first), at(50, 680, FULL), at(50, 660, '也很好。'), at(74, 640, first), at(50, 620, '再见。')))).toBe(`${first}${FULL}也很好。\n${first}再见。`)
    expect(read(page(...lines([FULL, '你好。', '我很好。'])))).toBe(`${FULL}你好。\n我很好。`)
  })
  it('end with a sentence that fills the line when the next one is indented, far away or somebody speaks', () => {
    const whole = `${FULL.slice(1)}。`
    expect(read(page(at(50, 700, whole), at(74, 680, FULL.slice(2)), at(50, 660, whole), at(50, 620, whole), at(50, 600, '小明：你好。')))).toBe([whole, `${FULL.slice(2)}${whole}`, whole, '小明：你好。'].join('\n'))
    expect(read(page(...lines([whole, whole])))).toBe(whole + whole)
  })
  it('are compared with those around them, because a page may hold several texts', () => {
    const wide = [0, 1, 2].map((i) => at(50, 500 - i * 32, i < 2 ? FULL : '好。'))
    // A headline that is wider than the column below it
    expect(read(page(at(50, 760, '一家人在北京的很长很长的一天和一个晚上', 20), ...lines([FULL, FULL, '你好。']), ...wide))).toBe(`一家人在北京的很长很长的一天和一个晚上\n${FULL}${FULL}你好。\n${FULL}${FULL}好。`)
  })
  it('are joined beside a picture, below which the column is wider', () => {
    const narrow = FULL.slice(0, 12)
    expect(read(page(...lines([narrow, narrow, narrow, narrow, narrow, FULL, FULL, '好。'])))).toBe(`${narrow.repeat(5)}${FULL.repeat(2)}好。`)
  })
  it('of a poem are not joined, and neither is a title', () => {
    expect(read(page(...lines(['床前明月光，', '疑是地上霜。', '举头望明月，', '低头思故乡。'])))).toBe('床前明月光，\n疑是地上霜。\n举头望明月，\n低头思故乡。')
    expect(read(page(...lines(['我和我的家人在北京的一天', '你好。', '再见。'])))).toBe('我和我的家人在北京的一天\n你好。\n再见。')
  })
  it('go on at the top of the next column and page', () => {
    const [b, c, d] = ['一', '二', '三'].map((n) => n + FULL.slice(1))
    expect(read(page(...lines([FULL, b]), ...lines([c, d], 350)), page(...lines([b, '好。'])))).toBe(`${FULL}${b}${c}${d}${b}好。`)
  })
  it('are followed by their translation, which breaks between words', () => {
    const vi = 'Chúng tôi học tiếng Trung mỗi ngày và rất vui'
    expect(read(page(at(50, 700, FULL), at(50, 680, '都很好。'), at(50, 660, vi), at(50, 640, 'vẻ.'), at(50, 600, '再见。'), at(50, 580, 'Tạm biệt.')))).toBe(`${FULL}都很好。\n${vi} vẻ.\n\n再见。\nTạm biệt.`)
  })
})

describe('pieces of a PDF', () => {
  it('come together in a line, whatever their order', () => {
    expect(read(page(at(74, 700, '汉'), at(50, 700, '我学'), at(86, 700.5, '字。')))).toBe('我学汉字。')
    expect(read(page(at(50, 700, '我有'), at(74, 700, ' '), at(77, 700, 'HSK 3'), at(109, 700, '的书。')))).toBe('我有 HSK 3的书。')
  })
  it('lose spaces that only stretch a line', () => {
    expect(read(page(at(50, 700, '我 们'), at(85, 700, '学习。')))).toBe('我们学习。')
    expect(read(page(at(50, 700, '第一课'), at(104, 700, '你好')))).toBe('第一课 你好')
  })
  it('that were written twice to look bold count once', () => {
    expect(read(page(at(50, 700, '你好'), at(50.4, 700, '你好')))).toBe('你好')
  })
  it('in a table stay in their cells', () => {
    expect(read(page(at(50, 700, '我很好。'), at(112, 700, 'Tôi khỏe.')))).toBe('我很好。\nTôi khỏe.')
  })
  it('get the characters that are meant instead of their parts, and none that cannot be seen', () => {
    expect(read(page(at(50, 700, '⼈⻓⾼\u200b︐⻝物︒')))).toBe('人长高，食物。')
  })
  it('may be turned, or go from top to bottom', () => {
    const turned = (x: number, str: string): Piece => ({ ...at(0, 0, str), transform: [0, 12, -12, 0, x, 50] })
    expect(read(page(turned(100, '你好。'), turned(120, '再见。')))).toBe('你好。\n再见。')
    const down = (x: number, str: string): Piece => ({ ...at(x, 700, str), width: 12, height: str.length * 12 })
    expect(read({ pieces: [down(500, FULL), down(480, '好。'), down(460, '再见。')], vertical: new Set(['f']) })).toBe(`${FULL}好。\n再见。`)
  })
})

it('pinyin above characters is left out, Vietnamese in small letters is not', () => {
  const text = textOfPdf([page(
    at(50, 700, '你'), at(50, 712, 'nǐ', 6), at(62, 700, '好。'), at(62, 712, 'hǎo', 6),
    // Without a tone that only pinyin has
    at(50, 672, 'shì de', 6), at(50, 660, '是的。'), at(50, 640, 'Vâng ạ.', 6), at(50, 624, '好。'),
  )])
  expect(text).toMatchObject({ text: '你好。\n\n是的。\nVâng ạ.\n好。', pinyin: 2 })
})

it('page numbers and headers are left out', () => {
  const body = ['一', '二', '三'].map((n, i) => page(at(50, 800, '汉语教程', 9), at(50, 700, `${n}月很好。`), at(300, 30, ['- 1 -', '第 2 页', '3 / 3'][i], 9)))
  expect(textOfPdf(body)).toMatchObject({ text: '一月很好。\n二月很好。\n三月很好。', empty: [] })
  // In the text, and on one page only, they stay
  expect(read(page(at(50, 800, '汉语教程'), at(50, 780, '12'), at(50, 700, '你好。')))).toBe('汉语教程\n12\n你好。')
})

it('says which pages have no text, whether the first line is a heading, and when characters are unknown', () => {
  expect(textOfPdf([page(at(50, 700, '我的家', 18), ...lines(['我家很大。', '你好。'], 50, 660)), page()])).toMatchObject({ heading: true, empty: [2], garbled: false })
  expect(textOfPdf([page(...lines(['我的家', '我家很大。']))])).toMatchObject({ heading: false })
  // A stamp of the app on every scanned page is no text
  expect(textOfPdf([1, 2, 3].map(() => page(at(400, 20, '扫描全能王 创建'))))).toMatchObject({ text: '', empty: [1, 2, 3] })
  expect(textOfPdf([])).toMatchObject({ text: '', empty: [], garbled: false })
  expect(textOfPdf([page(at(50, 700, '\ue001\ue002好'))]).garbled).toBe(true)
})
