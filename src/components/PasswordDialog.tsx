import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAccount } from '../account'
import { ApiFailure, explainFailure, googleConfirm, postPassword } from '../api'
import AwayLink from './AwayLink'
import Modal from './Modal'
import PasswordField from './PasswordField'

type Props = {
  /** false: the account gets its first password, after a confirmation at Google. */
  hasPassword: boolean
  onClose: () => void
  onDone: () => void
}

export default function PasswordDialog({ hasPassword, onClose, onDone }: Props) {
  const { user } = useAccount()
  const [current, setCurrent] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<unknown>(null)
  const title = hasPassword ? 'Đổi mật khẩu' : 'Đặt mật khẩu'

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setFailure(null)
    try {
      await postPassword({ password, ...(hasPassword && { current }) })
      onDone()
    } catch (e) {
      setFailure(e)
      setBusy(false)
    }
  }

  return (
    <Modal label={title} onClose={onClose}>
      <form onSubmit={submit}>
        <h2>{title}</h2>
        <p className="muted">Các trình duyệt và thiết bị khác sẽ bị đăng xuất. Máy này vẫn đăng nhập.</p>
        {/* Tells password managers which account this is */}
        <input type="text" className="sr-only" value={user?.email ?? ''} readOnly tabIndex={-1} autoComplete="username" aria-hidden="true" />
        {hasPassword && <PasswordField id="current-password" label="Mật khẩu hiện tại" value={current} onChange={(e) => { setCurrent(e.target.value); setFailure(null) }} autoFocus />}
        {hasPassword && <Link className="link" to="/reset-password" state={{ from: '/profile' }}>Quên mật khẩu?</Link>}
        <PasswordField id="new-password" label="Mật khẩu mới" value={password} onChange={(e) => { setPassword(e.target.value); setFailure(null) }} isNew autoFocus={!hasPassword} />
        {failure !== null && <p className="error" role="alert">{explainFailure(failure)}</p>}
        <div className="row end">
          {failure instanceof ApiFailure && failure.code === 'confirmation_needed' && <AwayLink className="btn outline tall" href={googleConfirm('password')}>Xác nhận với Google</AwayLink>}
          <button type="button" className="btn outline tall" onClick={onClose}>Huỷ</button>
          <button className="btn white tall" disabled={busy} aria-busy={busy}>{title}</button>
        </div>
      </form>
    </Modal>
  )
}
