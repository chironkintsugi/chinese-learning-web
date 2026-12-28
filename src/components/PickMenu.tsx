import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'

type Option = { value: string; label: ReactNode; count?: number }
type Props = { label: string; value: string; options: Option[]; onChange: (value: string) => void; className?: string }

/** Chooses one of many options in the look of the site; for 2 to 4 options use Segmented. An empty value means "all". */
export default function PickMenu({ label, value, options, onChange, className = '' }: Props) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const chosen = options.find((o) => o.value === value) ?? options[0]

  useEffect(() => {
    if (!open) return
    box.current!.querySelector<HTMLElement>('.menu [aria-pressed="true"]')?.focus()
    const down = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    window.addEventListener('pointerdown', down)
    return () => window.removeEventListener('pointerdown', down)
  }, [open])

  const close = () => {
    setOpen(false)
    button.current?.focus()
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return
    if (e.key === 'Escape') {
      e.preventDefault() // a dialog around it stays open
      close()
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const all = [...box.current!.querySelectorAll<HTMLElement>('.menu button')]
    all[(all.indexOf(document.activeElement as HTMLElement) + step + all.length) % all.length].focus()
  }

  return (
    <div className={`menu-wrap pick-menu ${className}`} ref={box} onKeyDown={onKeyDown} onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button ref={button} type="button" className={`btn outline ${!chosen.value || className ? '' : 'on'}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="sr-only">{label}</span> <span className="clip">{chosen.label}</span> <ChevronDown size={14} />
      </button>
      {open && (
        <div className="menu" role="group" aria-label={label}>
          {options.map((o) => (
            <button key={o.value} type="button" aria-pressed={o === chosen} onClick={() => { onChange(o.value); close() }}>
              <Check size={14} />
              <span className="clip">{o.label}</span>
              {o.count !== undefined && <small className="count">{o.count}</small>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
