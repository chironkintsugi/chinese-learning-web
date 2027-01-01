import { useCallback, useEffect, useRef, useState } from 'react'
import type { AiStatus } from '@schinese/shared'
import { explainFailure } from '../api'
import { addDrafts, translationPart } from './ai-drafts'
import { getAi, hasCode, postTranslation, useAsk } from './api'
import { clean, type Line } from './article-text'

/** What the AI may do. null: the server has no key, or nobody knows yet; then nothing about AI is shown. */
export function useAi() {
  const ask = useAsk()
  const [ai, setAi] = useState<AiStatus | null>(null)
  useEffect(() => {
    let live = true
    ask(getAi()).then((now) => { if (live) setAi(now) }, () => {})
    return () => { live = false }
  }, [ask])
  return { ai: ai?.enabled ? ai : null, setAi }
}

/**
 * Asks for drafts of all missing translations, one part after the other. change puts each part into the text, done gets
 * the sentences that received one.
 */
export function useTranslating(title: string, lines: Line[], change: (edit: (lines: Line[]) => Line[]) => void, done: (added: Line[]) => void) {
  const ask = useAsk()
  const now = useRef(lines)
  now.current = lines
  const [progress, setProgress] = useState<{ done: number; all: number } | null>(null)
  const [problem, setProblem] = useState('')
  const run = useRef<{ added: Line[] } | null>(null)
  useEffect(() => () => { run.current = null }, [])

  const end = useCallback(() => {
    const added = run.current?.added ?? []
    run.current = null
    setProgress(null)
    if (added.length) done(added)
  }, [done])

  const start = async () => {
    if (run.current) return
    const mine: { added: Line[] } = { added: [] }
    run.current = mine
    const all = lines.filter((l) => !l.vi.trim()).length
    setProblem('')
    setProgress({ done: 0, all })
    let trouble = ''
    let asked = 0
    for (let part = translationPart(now.current, 0); part; part = translationPart(now.current, part.next)) {
      const { sentences } = part
      try {
        const { items } = await ask(postTranslation({ title: clean(title).slice(0, 200), sentences }))
        if (run.current !== mine) return
        const next = addDrafts(now.current, sentences, items)
        mine.added.push(...next.filter((l, i) => l !== now.current[i]))
        now.current = next // the next part may come before this one is drawn
        change((lines) => addDrafts(lines, sentences, items))
      } catch (e) {
        if (run.current !== mine) return
        trouble = explainFailure(e)
        // Of the other parts it may think otherwise
        if (!hasCode(e, 'ai_refused')) break
      }
      asked += sentences.filter((s) => s.asked).length
      setProgress({ done: asked, all })
    }
    setProblem(trouble || (mine.added.length ? '' : 'AI chưa đưa ra bản dịch nào dùng được. Hãy thử lại.'))
    end()
  }
  return { progress, problem, start, stop: end }
}
