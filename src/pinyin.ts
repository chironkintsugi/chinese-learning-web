import { useEffect, useState } from 'react'
import { isHanzi } from './speech'
import { WORDS } from './vocab'

/** A word in a sentence with its pinyin. Punctuation has empty pinyin. */
export type Token = { text: string; pinyin: string }

const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('zh', { granularity: 'word' }) : null
const split = (s: string) => (segmenter ? Array.from(segmenter.segment(s), (x) => x.segment) : [...s])

/** Splits a sentence into words and adds pinyin; the pinyin library is loaded only when needed. */
export function useTokens(text: string): Token[] {
  const [tokens, setTokens] = useState<Token[]>(() => split(text).map((t) => ({ text: t, pinyin: '' })))
  useEffect(() => {
    let live = true
    import('pinyin-pro').then(({ pinyin }) => {
      if (!live) return
      const all = pinyin(text, { type: 'array' })
      let k = 0
      setTokens(split(text).map((t) => {
        const from = k
        k += [...t].length
        if (![...t].some(isHanzi)) return { text: t, pinyin: '' }
        // Multi-character words found in the vocabulary use its pinyin (correct neutral tones)
        const known = [...t].length > 1 && WORDS.get(t)?.pinyin
        return { text: t, pinyin: known || all.slice(from, k).join(' ') }
      }))
    }).catch(() => {}) // offline: still show the characters, just without pinyin
    return () => { live = false }
  }, [text])
  return tokens
}
