import { useCallback, useEffect, useMemo, useState } from 'react'
import { allTopics, type TopicChanges } from '@schinese/shared'
import { getTopics, useAsk } from './api'

export { nameOf } from '../topic-name'

/** The topics as they are now. Every change answers with the new state, so give its request to save(). */
export function useTopics() {
  const ask = useAsk()
  const [changes, setChanges] = useState<TopicChanges | null>(null)
  const [failure, setFailure] = useState<unknown>(null)
  const load = useCallback(async () => {
    try {
      setChanges(await ask(getTopics()))
      setFailure(null)
    } catch (e) {
      setFailure(e)
    }
  }, [ask])
  useEffect(() => { void load() }, [load])
  const save = useCallback(async (request: Promise<TopicChanges>) => setChanges(await ask(request)), [ask])
  const topics = useMemo(() => allTopics(changes?.topics ?? []), [changes])
  return { changes, topics, failure, load, save }
}
