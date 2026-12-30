import type { ReactNode } from 'react'

type Props<T extends string> = {
  label: string
  value: T
  options: { value: T; label: ReactNode }[]
  onChange: (v: T) => void
  /** For panels and players. */
  small?: boolean
}

export default function Segmented<T extends string>({ label, value, options, onChange, small }: Props<T>) {
  return (
    <div className={`segmented ${small ? 'small' : ''}`} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
