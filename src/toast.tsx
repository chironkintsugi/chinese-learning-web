import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import { appear } from './motion'

export type Toast = {
  /** What has happened, with a line in zh.ts. */
  text: string
  /** Name of the thing it happened to, shown as it is. */
  item?: string
  /** Offers to take it back. */
  undo?: () => void
}
type Shown = Toast & { id: number }

const MOST = 3
const TIME = 5000
const TIME_TO_UNDO = 8000

const Ctx = createContext<((t: Toast) => void) | null>(null)

function Item({ toast, held, close }: { toast: Shown; held: boolean; close: (id: number) => void }) {
  const { id, text, item, undo } = toast
  const box = useRef<HTMLLIElement>(null)
  // Not in CSS: putting the messages above a dialog would start all of them again
  useLayoutEffect(() => appear(box.current, { opacity: 0, translate: '0 8px' }), [])
  const rest = useRef(undo ? TIME_TO_UNDO : TIME)
  useEffect(() => {
    if (held) return
    const start = Date.now()
    const timer = setTimeout(() => close(id), rest.current)
    return () => {
      clearTimeout(timer)
      rest.current -= Date.now() - start
    }
  }, [held, id, close])
  return (
    <li ref={box} className="toast">
      <Check size={16} />
      <p className="grow"><span>{text}</span>{item && <> <b translate="no" lang={/\p{Script=Han}/u.test(item) ? 'zh-CN' : undefined}>{item}</b></>}</p>
      {undo && <button className="btn outline" onClick={() => { undo(); close(id) }}>Hoàn tác</button>}
      <button className="icon-btn" aria-label="Đóng thông báo" onClick={() => close(id)}><X size={14} /></button>
    </li>
  )
}

/** Short messages about what has just been done. Problems do not belong here: they stay next to what caused them. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Shown[]>([])
  const [held, setHeld] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const count = useRef(0)

  const add = useCallback((t: Toast) => {
    const id = ++count.current
    // The same message again replaces the first one
    setToasts((all) => [...all.filter((x) => x.text !== t.text || x.item !== t.item), { ...t, id }].slice(-MOST))
  }, [])
  const close = useCallback((id: number) => {
    setToasts((all) => all.filter((x) => x.id !== id))
    setHeld(false) // a removed button reports no blur
  }, [])

  // An open <dialog> covers everything except what was put above it later
  const newest = toasts.at(-1)?.id
  useEffect(() => {
    const el = box.current
    if (!newest || !el?.showPopover) return
    if (el.matches(':popover-open')) el.hidePopover()
    el.showPopover()
  }, [newest])

  return (
    <Ctx.Provider value={add}>
      {children}
      <div
        ref={box} popover="manual" className="toasts" role="region" aria-label="Thông báo" aria-live="polite"
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHeld(true) }} onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
      >
        <ul>{toasts.map((t) => <Item key={t.id} toast={t} held={held} close={close} />)}</ul>
      </div>
    </Ctx.Provider>
  )
}

export function useToast() {
  const add = useContext(Ctx)
  if (!add) throw new Error('useToast must be used inside ToastProvider')
  return add
}
