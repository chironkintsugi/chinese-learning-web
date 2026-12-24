import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

type Props = { label: string; onClose: () => void; className?: string; closeButton?: boolean; children: ReactNode }

/** Dialog built on the native <dialog>: locks the background and handles Esc by itself. */
export default function Modal({ label, onClose, className = '', closeButton = true, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog ref={ref} className={`dialog modal ${className}`} aria-label={label} onCancel={(e) => { e.preventDefault(); onClose() }}>
      {closeButton && <button className="icon-btn modal-x" aria-label="Đóng" onClick={onClose}><X size={16} /></button>}
      {children}
    </dialog>
  )
}
