import { useEffect, useState } from 'react'
import { loadLevels, missingLevels } from './vocab'

/** Loads the levels of these words. When ready, WORDS has all of them; words of no level need no loading. */
export function useWords(words: { id: string }[]) {
  const missing = missingLevels(words).join()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [, loaded] = useState('')
  useEffect(() => {
    setFailed(false)
    if (!missing) return
    let live = true
    loadLevels(missing.split(',').map(Number)).then(() => live && loaded(missing), () => live && setFailed(true))
    return () => { live = false }
  }, [missing, attempt])
  return { ready: !missing, failed: !!missing && failed, retry: () => setAttempt(attempt + 1) }
}
