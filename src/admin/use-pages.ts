import { useCallback, useEffect, useRef, useState } from 'react'
import { useAsk } from './api'

/** A list that comes in parts. get has to stay the same function until another list is wanted. */
export function usePages<T extends { id: string }>(get: (cursor?: string) => Promise<{ items: T[]; nextCursor: string | null }>) {
  const ask = useAsk()
  const [items, setItems] = useState<T[] | null>(null)
  const [next, setNext] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<unknown>(null)
  const asked = useRef(0)

  const load = useCallback(async (cursor?: string) => {
    const mine = ++asked.current
    try {
      const page = await ask(get(cursor))
      if (mine !== asked.current) return // another filter was chosen meanwhile
      // Saved between two parts, one moves to the front and would come again
      setItems((old) => (cursor && old ? [...old, ...page.items.filter((a) => !old.some((o) => o.id === a.id))] : page.items))
      setNext(page.nextCursor)
      setFailure(null)
    } catch (e) {
      if (mine === asked.current) setFailure(e)
    }
  }, [ask, get])
  useEffect(() => {
    setItems(null)
    setFailure(null)
    void load()
  }, [load])
  const more = async () => {
    setBusy(true)
    await load(next!)
    setBusy(false)
  }
  return { items, next, busy, failure, load, more }
}
