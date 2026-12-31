import { useCallback } from 'react'
import { usePages as useParts } from '../use-pages'
import { useAsk } from './api'

/** A list of the admin area that comes in parts, see src/use-pages.ts. */
export function usePages<T extends { id: string }>(get: (cursor?: string) => Promise<{ items: T[]; nextCursor: string | null }>) {
  const ask = useAsk()
  return useParts(useCallback((cursor?: string) => ask(get(cursor)), [ask, get]))
}
