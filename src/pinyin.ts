import { useEffect, useState } from 'react'
import { isHanzi } from './speech'
import { WORDS } from './vocab'

/** Một từ trong câu, kèm phiên âm. Dấu câu có pinyin rỗng. */
export type Token = { text: string; pinyin: string }

const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('zh', { granularity: 'word' }) : null
const split = (s: string) => (segmenter ? Array.from(segmenter.segment(s), (x) => x.segment) : [...s])

/** Tách câu thành từ và thêm phiên âm; thư viện phiên âm chỉ tải khi cần. */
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
        // Từ nhiều chữ đã có trong bộ từ thì dùng phiên âm ở đó (đúng thanh nhẹ)
        const known = [...t].length > 1 && WORDS.get(t)?.pinyin
        return { text: t, pinyin: known || all.slice(from, k).join(' ') }
      }))
    }).catch(() => {}) // mất mạng: vẫn hiện chữ Hán, chỉ thiếu phiên âm
    return () => { live = false }
  }, [text])
  return tokens
}
