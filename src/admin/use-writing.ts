import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Colleague } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import { showTitle } from '../page-title'
import { useToast } from '../toast'
import { hasCode, useAsk } from './api'
import { addPinyin, clean, type Line } from './article-text'
import type { AnyDraft, DraftStore } from './drafts'

/** What the server knows of everything that staff write. */
export type Saved = { version: number; title: string; author: Colleague | null; editor: Colleague | null; updatedAt: string }

/** How articles and lessons differ. S comes from the server, D is edited here, B is sent. */
export type Kind<S extends Saved, D extends AnyDraft, B> = {
  /** Address of the list. */
  path: string
  /** Codes of the server: it is deleted, or somebody else was faster. */
  missing: string
  changed: string
  get: (id: string) => Promise<S>
  put: (id: string, body: B) => Promise<S>
  drafts: DraftStore<D>
  draftOf: (saved: S) => D
  /** Whether the server would keep the same. */
  same: (a: D, b: D) => boolean
  /** Whether something that was typed would be gone after saving. */
  loses: (draft: D) => boolean
  /** Whether it has to stay as it is for now; admins may change it nevertheless. */
  waits?: (saved: S) => boolean
}

type Loaded<S, D> = { id: string; saved: S | null | 'missing'; draft: D | null }

/** Brings what the server has and what this browser kept. saved null: a new one that the server does not know yet. */
export function useLoaded<S extends Saved, D extends AnyDraft, B>(kind: Kind<S, D, B>, id: string, valid: boolean) {
  const userId = useAccount().user!.id
  const location = useLocation()
  const fresh = useRef(false)
  fresh.current = !!location.state?.fresh
  const ask = useAsk()
  const [loaded, setLoaded] = useState<Loaded<S, D> | null>(null)
  const [failure, setFailure] = useState<unknown>(null)

  const load = useCallback(async () => {
    if (!valid) return
    const draft = kind.drafts.read(userId, id)
    if (draft ? !draft.version : fresh.current) return setLoaded({ id, saved: null, draft })
    try {
      const saved = await ask(kind.get(id))
      setLoaded({ id, saved, draft: kind.drafts.read(userId, id) })
      setFailure(null)
    } catch (e) {
      if (hasCode(e, kind.missing)) setLoaded({ id, saved: 'missing', draft })
      else setFailure(e)
    }
  }, [ask, id, userId, valid, kind])
  useEffect(() => { void load() }, [load])

  return { now: loaded?.id === id ? loaded : null, failure, load }
}

/** The state of an editor: the draft, what of it is saved, and what happens when two people write at once. */
export function useWriting<S extends Saved, D extends AnyDraft, B>(kind: Kind<S, D, B>, id: string, first: S | null, start: D) {
  const { user, role } = useAccount()
  const userId = user!.id
  const { drafts, draftOf } = kind
  const ask = useAsk()
  const toast = useToast()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [draft, setDraft] = useState(start)
  const [saved, setSaved] = useState(first)
  const waiting = !!saved && role !== 'admin' && !!kind.waits?.(saved)
  const readOnly = waiting || (!!saved && role !== 'admin' && saved.author?.id !== userId)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [conflict, setConflict] = useState<S | null>(null)
  const [kept, setKept] = useState(true)
  /** Pinyin by sentence, so that a correction survives when the text around it changes. */
  const known = useRef(new Map<string, string>())

  const change = useCallback((some: Partial<D>) => {
    setDraft((d) => ({ ...d, ...some }))
    setProblem('')
  }, [])
  const before = useMemo(() => (saved ? draftOf(saved) : drafts.blank), [saved, draftOf, drafts])
  const dirty = useMemo(() => !kind.same(draft, before) || kind.loses(draft), [kind, draft, before])
  /** The draft that this browser held when the page was opened. */
  const [restored, setRestored] = useState(!!first && dirty)

  useEffect(() => {
    if (readOnly) return
    if (dirty) setKept(drafts.keep(userId, id, draft))
    else drafts.drop(userId, id)
  }, [readOnly, dirty, draft, userId, id, drafts])
  useEffect(() => {
    if (!dirty || kept || readOnly) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty, kept, readOnly])

  const lines: Line[] = draft.lines
  useEffect(() => {
    for (const l of lines) if (l.pinyin?.trim()) known.current.set(l.hanzi, l.pinyin)
    if (lines.every((l) => l.pinyin !== null)) return
    let live = true
    addPinyin(lines).then((all) => {
      const made = new Map(all.map((l) => [l.hanzi, l.pinyin]))
      if (live) setDraft((d) => ({ ...d, lines: d.lines.map((l) => (l.pinyin === null ? { ...l, pinyin: made.get(l.hanzi) ?? null } : l)) }))
    }, () => {}) // without a connection: saving tries again and says so
    return () => { live = false }
  }, [lines])

  const name = clean(draft.title)
  useEffect(() => showTitle(pathname), [pathname, name])

  /** build answers what is sent for this version, or the sentence that says why it cannot be. */
  const save = async (build: (version: number) => Promise<B | string>, version = draft.version) => {
    if (busy) return
    setBusy(true)
    setProblem('')
    try {
      const body = await build(version)
      if (typeof body === 'string') return setProblem(body)
      const now = await ask(kind.put(id, body))
      setSaved(now)
      // What was typed while the answer was on its way stays
      setDraft((d) => ({ ...d, version: now.version }))
      setRestored(false)
      toast({ text: 'Đã lưu bài', item: now.title || undefined })
      if (!saved) navigate(pathname, { replace: true, state: null }) // no longer a new one
    } catch (e) {
      if (!hasCode(e, kind.changed)) return setProblem(explainFailure(e))
      try {
        setConflict(await ask(kind.get(id)))
      } catch (e) {
        setProblem(explainFailure(e))
      }
    } finally {
      setBusy(false)
    }
  }

  /** Gives up what is written here for what the server has; can be undone, also after leaving the page. */
  const giveUp = (now: S) => {
    const mine = draft
    setSaved(now)
    setDraft(draftOf(now))
    setRestored(false)
    setProblem('')
    toast({ text: 'Đã bỏ phần chưa lưu', undo: () => { drafts.keep(userId, id, mine); setDraft(mine) } })
  }

  /** For a toast: everything as it is now. */
  const undo = () => {
    const mine = draft
    return () => { drafts.keep(userId, id, mine); setDraft((d) => ({ ...mine, version: d.version })) }
  }

  /** After deleting it on the server. */
  const leave = () => {
    drafts.drop(userId, id)
    navigate(kind.path)
    toast({ text: 'Đã xóa bài' })
  }

  return {
    draft, setDraft, change, saved, setSaved, readOnly, waiting, dirty, kept, name, known: known.current, busy, problem, setProblem, conflict, setConflict, save, giveUp, undo, leave,
    /** Shows what somebody changed here some time ago instead of what the server has. */
    restored: restored && dirty,
  }
}
