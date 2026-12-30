import { COMMON, TOPIC_WORDS } from './topic-words.ts'
import { allTopics, TOPICS, type Classifier, type TopicChanges, type TopicSlug, type WordChange } from './topics.ts'

/** The words that the app ships for a topic, with their weights. */
export const shippedWords = (slug: TopicSlug) =>
  new Map<string, number>(TOPIC_WORDS[slug].split(' ').map((w) => (w.startsWith('~') ? [w.slice(1), 0.5] : [w, 1])))

/** The words of a topic with the changes of admins; weight 0 is a word that they took away. */
export function wordsOfTopic(slug: TopicSlug, changes: WordChange[]) {
  const words = shippedWords(slug)
  for (const c of changes) if (c.slug === slug) words.set(c.word, c.weight)
  return words
}

/** Which topics a word speaks for, and how much. */
export type TopicWords = Map<string, Map<TopicSlug, number>>

/** The words that classify() looks for: those of hidden topics do not count, those of merged ones count for the other topic. */
export function topicWords({ topics, words }: Pick<TopicChanges, 'topics' | 'words'>): TopicWords {
  const all: TopicWords = new Map()
  const list = allTopics(topics)
  for (const topic of list) {
    const target = topic.mergedInto ? list.find((t) => t.slug === topic.mergedInto)! : topic
    if (target.hidden) continue
    for (const [word, weight] of wordsOfTopic(topic.slug, words)) {
      if (!weight) continue
      const speaksFor = all.get(word) ?? new Map<TopicSlug, number>()
      all.set(word, speaksFor.set(target.slug, Math.max(speaksFor.get(target.slug) ?? 0, weight)))
    }
  }
  return all
}

const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('zh', { granularity: 'word' }) : null
/** Characters of the longest word, see TopicWord. */
const LONGEST = 10

/** The words of a text that the list knows. Neighbors are joined when it knows the longer word, so that 人工智能 is found. */
function knownWords(text: string, words: TopicWords) {
  const upper = text.toUpperCase()
  const parts = segmenter ? Array.from(segmenter.segment(upper), (x) => x.segment) : [...upper]
  const found: string[] = []
  for (let i = 0; i < parts.length;) {
    let known = ''
    let next = i + 1
    for (let j = i, joined = ''; j < parts.length && joined.length < LONGEST; j++) {
      joined += parts[j]
      if (!words.has(joined)) continue
      known = joined
      next = j + 1
    }
    if (known) found.push(known)
    i = next
  }
  return found
}

/** words are those that spoke for the topic, the strongest first. */
export type Suggestion = { slug: TopicSlug; points: number; words: { word: string; points: number }[] }

/** Sorts a text by its words: up to three topics, the best first. certain is about the first one. */
export function classify({ title, text }: { title: string; text: string }, words: TopicWords, numbers: Classifier) {
  const inTitle = new Set(knownWords(title, words))
  const times = new Map([...inTitle].map((w) => [w, 0]))
  for (const w of knownWords(text, words)) times.set(w, (times.get(w) ?? 0) + 1)

  const found = new Map<TopicSlug, Suggestion['words']>()
  for (const [word, n] of times) {
    const topics = words.get(word)!
    const often = (1 - numbers.repeat ** n) / (1 - numbers.repeat) + (inTitle.has(word) ? numbers.title : 0)
    for (const [slug, weight] of topics) {
      const points = (often * weight * numbers.shared ** (topics.size - 1)) / COMMON[slug] ** numbers.balance
      if (points) found.set(slug, [...(found.get(slug) ?? []), { word, points }])
    }
  }

  const suggestions: Suggestion[] = TOPICS.filter((t) => found.has(t.slug)).map(({ slug }) => {
    const list = found.get(slug)!.sort((a, b) => b.points - a.points)
    return { slug, points: list.reduce((sum, w) => sum + w.points, 0), words: list }
  }).sort((a, b) => b.points - a.points)
  const [first, second] = suggestions
  const certain = !!first && first.words.length >= numbers.minWords && first.points >= numbers.lead * (second?.points ?? 0)
  return { suggestions: suggestions.slice(0, 3), certain }
}
