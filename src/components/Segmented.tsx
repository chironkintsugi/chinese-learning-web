type Props<T extends string> = {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  variant?: 'light' | 'dark'
}

export default function Segmented<T extends string>({ label, value, options, onChange, variant = 'light' }: Props<T>) {
  return (
    <div className={`segmented ${variant}`} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
