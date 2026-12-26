import { useState } from 'react'
import { useAccount } from '../account'
import { ApiFailure, explainFailure, googleConfirm } from '../api'
import AwayLink from './AwayLink'
import GoogleLogo from './GoogleLogo'
import Modal from './Modal'
import PasswordField from './PasswordField'

type Props = {
  hasPassword: boolean
  /** true: just came back from confirming at Google. */
  confirmed: boolean
  onClose: () => void
}

export default function DeleteAccountDialog({ hasPassword, confirmed, onClose }: Props) {
  const { user, remove } = useAccount()
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<unknown>(null)
  const ready = hasPassword || (confirmed && !(failure instanceof ApiFailure && failure.code === 'confirmation_needed'))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!ready) return
    setBusy(true)
    setFailure(null)
    try {
      await remove(hasPassword ? { password } : {})
    } catch (e) {
      setFailure(e)
      setBusy(false)
    }
  }

  return (
    <Modal label="Xóa tài khoản" onClose={onClose}>
      <form onSubmit={submit}>
        <h2>Xóa tài khoản</h2>
        <p className="delete-email" translate="no"><b>{user?.email}</b></p>
        <p className="muted">Tài khoản cùng tên, ảnh và các cách đăng nhập sẽ bị xóa vĩnh viễn, trên mọi thiết bị. Tiến độ học lưu trong trình duyệt này vẫn còn.</p>
        {hasPassword && <PasswordField id="current-password" label="Mật khẩu hiện tại" value={password} onChange={(e) => { setPassword(e.target.value); setFailure(null) }} autoFocus />}
        {!hasPassword && !ready && failure === null && <p>Tài khoản này không có mật khẩu, nên hãy đăng nhập lại bằng Google để xác nhận.</p>}
        {failure !== null && <p className="error" role="alert">{explainFailure(failure)}</p>}
        <div className="row end">
          <button type="button" className="btn outline tall" onClick={onClose}>Huỷ</button>
          {ready
            ? <button className="btn tall red" disabled={busy} aria-busy={busy}>Xóa vĩnh viễn</button>
            : <AwayLink className="btn outline tall" href={googleConfirm('delete')}><GoogleLogo /> Xác nhận với Google</AwayLink>}
        </div>
      </form>
    </Modal>
  )
}
