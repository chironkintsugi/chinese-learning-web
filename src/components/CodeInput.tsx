type Props = Omit<React.ComponentProps<'input'>, 'value' | 'onChange'> & { value: string; onChange: (code: string) => void }

const LENGTH = 6

/**
 * Six boxes for a code. They are only drawn: one invisible input lies above them, so that pasting, filling in from a
 * message, deleting and screen readers work as in any other field. Everything but digits is dropped.
 */
export default function CodeInput({ value, onChange, ...input }: Props) {
  return (
    <div className="code-input">
      <input
        {...input} value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, LENGTH))}
        // The cursor cannot be seen, so it always stays behind the last digit
        onSelect={(e) => {
          const el = e.currentTarget
          if (el.selectionStart === el.selectionEnd && el.selectionEnd !== el.value.length) el.setSelectionRange(el.value.length, el.value.length)
        }}
        type="text" inputMode="numeric" autoComplete="one-time-code" pattern={`[0-9]{${LENGTH}}`} required
      />
      {Array.from({ length: LENGTH }, (_, i) => (
        <span key={i} aria-hidden="true" className={i === Math.min(value.length, LENGTH - 1) ? 'is-next' : undefined}>{value[i]}</span>
      ))}
    </div>
  )
}
