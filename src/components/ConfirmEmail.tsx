import { useState } from 'react'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import CodeInput from './CodeInput'

type Props = {
  id: string
  email: string
  /** Sends a new code; missing after a reload, because the password is not kept. */
  onResend?: () => Promise<void>
  onBack: () => void
}

/** Second step of registering: the code from the email. */
export default function ConfirmEmail({ id, email, onResend, onBack }: Props) {
  const { confirm } = useAccount()
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [resent, setResent] = useState(false)

  const attempt = async (run: () => Promise<void>) => {
    setBusy(true)
    setError('')
    setResent(false)
    try {
      await run()
      return true
    } catch (e) {
      setError(explainFailure(e))
      return false
    } finally {
      setBusy(false)
    }
  }
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    void attempt(() => confirm({ id, code }))
  }
  const resend = async () => {
    if (!await attempt(onResend!)) return
    setCode('')
    setResent(true)
  }

  return (
    <>
      <h1>Nhập mã xác nhận</h1>
      <p className="muted"><span>Mã gồm 6 số đã được gửi tới</span> <b translate="no">{email}</b></p>
      <form onSubmit={submit}>
        <div>
          <label htmlFor="code">Mã xác nhận</label>
          <CodeInput id="code" value={code} onChange={(next) => { setCode(next); setError('') }} autoFocus aria-describedby="code-hint" />
          <small id="code-hint" className="muted">Mã có hiệu lực 15 phút. Nếu không thấy email, hãy xem cả thư rác.</small>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        {resent && <p className="good" role="status">Đã gửi mã mới. Mã cũ không dùng được nữa.</p>}
        <button className="btn white big" disabled={busy}>Xác nhận</button>
      </form>
      {onResend && <button className="btn outline big" disabled={busy} onClick={resend}>Gửi lại mã</button>}
      <button className="link" disabled={busy} onClick={onBack}>Nhập lại thông tin</button>
    </>
  )
}
