import { describe, expect, it } from 'vitest'
import { classify, shippedWords, topicWords, wordsOfTopic } from './classify.ts'
import { allTopics, ChangeTopic, ChangeWords, CLASSIFIER, OrderTopics, TOPICS, TopicWord, type Classifier, type TopicChange, type WordChange } from './topics.ts'

const change = (slug: TopicChange['slug'], some: Partial<TopicChange>): TopicChange =>
  ({ slug, nameVi: null, nameZh: null, emoji: null, color: null, hint: null, position: null, hidden: false, mergedInto: null, ...some })
type Options = { title?: string; topics?: TopicChange[]; words?: WordChange[]; numbers?: Partial<Classifier> }
const sort = (text: string, { title = '', topics = [], words = [], numbers }: Options = {}) =>
  classify({ title, text }, topicWords({ topics, words }), { ...CLASSIFIER, ...numbers })
const FOOTBALL = '昨天的足球比赛很精彩，我们的球队赢了，球员和教练都很高兴。'

describe('classify', () => {
  it('names the topic and the words that spoke for it, the strongest first', () => {
    const { suggestions, certain } = sort(FOOTBALL)
    expect(certain).toBe(true)
    expect(suggestions[0].slug).toBe('sports')
    expect(suggestions[0].words.map((w) => w.word)).toEqual(expect.arrayContaining(['足球', '比赛', '球队', '教练']))
    const points = suggestions[0].words.map((w) => w.points)
    expect(points).toEqual([...points].sort((a, b) => b - a))
    expect(suggestions[0].points).toBeCloseTo(points.reduce((a, b) => a + b))
    expect(suggestions.length).toBeLessThanOrEqual(3)
  })

  it('has nothing to say about a text without known words', () => {
    for (const text of ['', '   ', 'Xin chào 123', '。。。', '😀']) expect(sort(text)).toEqual({ suggestions: [], certain: false })
  })

  it('finds a longer word that the splitting takes apart, in small letters as well', () => {
    const words = [{ slug: 'science' as const, word: 'AI机器人大会', weight: 5 }]
    expect(sort('今天有ai机器人大会。', { words }).suggestions[0]).toMatchObject({ slug: 'science', words: [{ word: 'AI机器人大会' }] })
  })

  it('counts a repeated word less every time and a word in the title more', () => {
    const points = (text: string, title = '') => sort(text, { title }).suggestions.find((s) => s.slug === 'sports')!.points
    const once = points('足球')
    expect(points('足球，足球')).toBeCloseTo(once * 1.5)
    expect(points('足球，足球，足球')).toBeCloseTo(once * 1.75)
    expect(points('', '足球')).toBeCloseTo(once * CLASSIFIER.title)
    expect(points('足球', '足球')).toBeCloseTo(once * (1 + CLASSIFIER.title))
  })

  it('is certain only with enough different words and far ahead of the second', () => {
    expect(sort('足球，足球，足球，足球').certain).toBe(false)
    expect(sort(FOOTBALL, { numbers: { minWords: 20 } }).certain).toBe(false)
    const { suggestions: [first, second] } = sort(`${FOOTBALL}他吃了米饭和饺子。`)
    const lead = first.points / second.points
    expect(sort(`${FOOTBALL}他吃了米饭和饺子。`, { numbers: { lead: lead + 0.01 } }).certain).toBe(false)
    expect(sort(`${FOOTBALL}他吃了米饭和饺子。`, { numbers: { lead: Math.max(1, lead - 0.01) } }).certain).toBe(true)
  })
})

describe('changes of admins', () => {
  const slugs = (r: ReturnType<typeof sort>) => r.suggestions.map((s) => s.slug)

  it('a hidden topic is not suggested', () => {
    expect(slugs(sort(FOOTBALL, { topics: [change('sports', { hidden: true })] }))).not.toContain('sports')
  })

  it('the words of a merged topic speak for the other one', () => {
    const merged = sort(FOOTBALL, { topics: [change('sports', { mergedInto: 'health' })] })
    expect(slugs(merged)[0]).toBe('health')
    expect(slugs(merged)).not.toContain('sports')
    const both = [change('sports', { mergedInto: 'health' }), change('health', { hidden: true })]
    expect(slugs(sort(FOOTBALL, { topics: both }))).not.toContain('health')
  })

  it('words are added, weighted and taken away', () => {
    expect(slugs(sort('量子纠缠', { words: [{ slug: 'science', word: '量子纠缠', weight: 1 }] }))).toEqual(['science'])
    expect(slugs(sort('足球', { words: [{ slug: 'sports', word: '足球', weight: 0 }] }))).toEqual([])
    const words: WordChange[] = [{ slug: 'sports', word: '足球', weight: 3 }, { slug: 'food', word: '足球', weight: 1 }]
    expect(wordsOfTopic('sports', words).get('足球')).toBe(3)
    expect(shippedWords('sports').get('足球')).toBe(0.5) // of HSK 2, and the change did not touch the list itself
  })

  it('names, colors and order replace those that the app ships', () => {
    const topics = allTopics([change('food', { nameVi: 'Món ăn', position: 1 }), change('family', { position: 0, color: 5 })])
    expect(topics.slice(0, 3)).toMatchObject([{ slug: 'family', nameVi: 'Gia đình', color: 5 }, { slug: 'food', nameVi: 'Món ăn', nameZh: '饮食' }, { slug: 'health' }])
    expect(topics).toHaveLength(TOPICS.length)
    expect(allTopics([]).map((t) => t.slug)).toEqual(TOPICS.map((t) => t.slug))
  })
})

describe('what may be sent', () => {
  const ok = (schema: { safeParse: (x: unknown) => { success: boolean } }, x: unknown) => schema.safeParse(x).success

  it('words are Chinese characters, letters and digits', () => {
    expect([' 足球 ', 'ai', '5G', '人工智能技术发展趋势'].map((w) => TopicWord.parse(w))).toEqual(['足球', 'AI', '5G', '人工智能技术发展趋势'])
    for (const w of ['', '  ', '足 球', '足球！', 'bóng', '人工智能技术发展趋势吗']) expect(ok(TopicWord, w), w).toBe(false)
    expect(ok(ChangeWords, { words: [{ word: 'ai', weight: 1 }, { word: 'AI', weight: 2 }] })).toBe(false)
    expect(ok(ChangeWords, { words: [] })).toBe(false)
  })

  it('an emoji is exactly one', () => {
    for (const { emoji } of TOPICS) expect(ok(ChangeTopic, { emoji }), emoji).toBe(true)
    for (const emoji of ['👨‍👩‍👧', '👍🏽', '🇻🇳', '❤️']) expect(ok(ChangeTopic, { emoji }), emoji).toBe(true)
    for (const emoji of ['', 'a', '1', '🍜🍜', '🍜 a', '<b>']) expect(ok(ChangeTopic, { emoji }), emoji).toBe(false)
  })

  it('an order names every topic once', () => {
    const order = TOPICS.map((t) => t.slug)
    expect(ok(OrderTopics, { order: [...order].reverse() })).toBe(true)
    for (const wrong of [order.slice(1), [...order.slice(1), 'family'], [...order, 'food'], [...order.slice(1), 'x']]) expect(ok(OrderTopics, { order: wrong })).toBe(false)
  })
})
