import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function Carousel({ label, perView, children }: { label: string; perView: 3 | 5; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const t = track.current
    if (!t) return // ResizeObserver may still fire right after leaving the page
    setEdge({ start: t.scrollLeft < 2, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 2 })
  }, [])

  useEffect(() => {
    const ro = new ResizeObserver(update)
    ro.observe(track.current!)
    return () => ro.disconnect()
  }, [update])

  const go = (dir: number) => track.current!.scrollBy({ left: dir * track.current!.clientWidth, behavior: 'smooth' })

  return (
    <div className={`carousel per-${perView}`} role="group" aria-label={label}>
      <button className="arrow" aria-label="Lùi lại" disabled={edge.start} onClick={() => go(-1)}><ArrowLeft size={16} /></button>
      <div className="track" ref={track} onScroll={update}>{children}</div>
      <button className="arrow" aria-label="Xem tiếp" disabled={edge.end} onClick={() => go(1)}><ArrowRight size={16} /></button>
    </div>
  )
}
