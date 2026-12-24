import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole } from 'lucide-react'

type Props = {
  id: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  /** true: somebody chooses a password, so the rules apply and are shown. */
  isNew?: boolean
  /** In a dialog: the field to start in. */
  autoFocus?: boolean
}

export default function PasswordField({ id, label, value, onChange, isNew = false, autoFocus }: Props) {
  const [visible, setVisible] = useState(false)
  return (
    <div className="password-field">
      <label htmlFor={id}>{label}</label>
      <span className="field">
        <LockKeyhole size={16} />
        <input
          id={id} type={visible ? 'text' : 'password'} value={value} onChange={onChange}
          // React's autoFocus is too early for a <dialog>, which looks for the attribute when it opens
          ref={(el) => { if (autoFocus) el?.setAttribute('autofocus', '') }}
          required minLength={isNew ? 10 : undefined} maxLength={200} autoComplete={isNew ? 'new-password' : 'current-password'}
          aria-describedby={isNew ? `${id}-hint` : undefined}
        />
        <button type="button" className="icon-btn" aria-label="Hiện mật khẩu" aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={16} /> : <Eye size={16} />}</button>
      </span>
      {isNew && <small id={`${id}-hint`} className="muted">Ít nhất 10 ký tự. Hiện chưa có cách lấy lại mật khẩu, nên hãy cất mật khẩu cẩn thận.</small>}
    </div>
  )
}
