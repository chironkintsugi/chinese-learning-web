import { useEffect, useRef, useState } from 'react'
import { locale } from '../i18n'
import { addDays, dayKey } from '../store'

const H = 176
const PAD = { top: 8, right: 27, bottom: 28, left: 37 }

const shortDate = (d: Date) => `${d.getDate()} thg ${d.getMonth() + 1}`

/** Đỉnh trục y: bội số của 4, tối thiểu 4, để các mốc luôn là số nguyên. */
function niceMax(max: number) {
  const step = Math.max(1, max / 4)
  const mag = 10 ** Math.floor(Math.log10(step))
  const nice = [1, 2, 5, 10].map((k) => k * mag).find((k) => k >= step)!
  return nice * 4
}

type Props = { range: number; unit: string; label: string; valueOf: (day: string) => number }

/** Biểu đồ đường theo ngày, kết thúc ở hôm nay. Rê chuột hoặc dùng phím mũi tên để xem từng ngày. */
export default function DayChart({ range, unit, label, valueOf }: Props) {
  const [hover, setHover] = useState<number | null>(null)
  const [width, setWidth] = useState(500)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [])

  const today = new Date()
  const data = Array.from({ length: range }, (_, i) => {
    const date = addDays(today, i - range + 1)
    return { date, value: Math.round(valueOf(dayKey(date)) * 10) / 10 }
  })

  const max = niceMax(Math.max(...data.map((d) => d.value)))
  const plotW = Math.max(0, width - PAD.left - PAD.right)
  const plotH = H - PAD.top - PAD.bottom
  const x = (i: number) => PAD.left + (plotW * i) / (range - 1)
  const y = (v: number) => PAD.top + plotH * (1 - v / max)
  const labelEvery = Math.ceil(range / Math.max(2, Math.floor(plotW / 62)))
  const active = hover === null ? null : data[hover] ?? null

  const onMove = (e: React.PointerEvent) => {
    const px = e.clientX - box.current!.getBoundingClientRect().left - PAD.left
    setHover(Math.min(range - 1, Math.max(0, Math.round((px / plotW) * (range - 1)))))
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
    if (!step) return
    e.preventDefault()
    setHover((h) => Math.min(range - 1, Math.max(0, (h ?? range - 1) + step)))
  }

  return (
    <>
      <div
        className="chart" ref={box} tabIndex={0} role="group"
        aria-label={label}
        onPointerMove={onMove} onPointerLeave={() => setHover(null)}
        onKeyDown={onKeyDown} onBlur={() => setHover(null)}
      >
        <svg width={width} height={H} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((k) => {
            const v = (max / 4) * k
            return (
              <g key={k}>
                <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={y(v)} y2={y(v)} />
                <text x={PAD.left - 8} y={y(v) + 4} textAnchor="end">{v}</text>
              </g>
            )
          })}
          {data.map((d, i) =>
            (range - 1 - i) % labelEvery === 0 && (
              <text key={i} x={x(i)} y={H - 10} textAnchor="middle">{shortDate(d.date)}</text>
            ),
          )}
          {active && <line className="cross" x1={x(hover!)} x2={x(hover!)} y1={PAD.top} y2={y(0)} />}
          <polyline className="line" points={data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ')} />
          {active && <circle className="dot" cx={x(hover!)} cy={y(active.value)} r="5" />}
        </svg>
        {active && (
          <div
            className={`tooltip ${hover! > (range - 1) / 2 ? 'to-left' : ''}`} role="status"
            style={{ left: x(hover!), top: Math.max(0, y(active.value) - 58) }}
          >
            <strong>{active.value.toLocaleString(locale)} {unit}</strong>
            <span>{shortDate(active.date)}</span>
          </div>
        )}
      </div>

      <table className="sr-only">
        <caption>{label}</caption>
        <thead><tr><th>Ngày</th><th>{unit}</th></tr></thead>
        <tbody>{data.map((d) => <tr key={dayKey(d.date)}><td>{shortDate(d.date)}</td><td>{d.value}</td></tr>)}</tbody>
      </table>
    </>
  )
}
