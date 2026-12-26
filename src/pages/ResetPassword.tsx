import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAccount } from '../account'
import { ApiFailure, explainFailure, postCheckReset, postReset } from '../api'
import CodeInput from '../components/CodeInput'
import PasswordField from '../components/PasswordField'
import { Logo } from '../components/Sidebar'
import { BRAND } from '../data'
import { forgetWaiting, readWaiting, RESETTING, sameEmail, write, type Waiting } from '../sign-in'

/** Three steps: the email, the code sent to it, and only after the right code the new password. */
export default function ResetPassword() {
  const { user, reset } = useAccount()
  const { state } = useLocation() // { from, email }: the page to continue to, and what was typed on the sign-in page
  const [from] = useState<string | null>(() => state?.from ?? null)
  const [email, setEmail] = useState<string>(() => user?.email ?? state?.email ?? '')
  const [waiting, setWaiting] = useState(() => {
    const w = readWaiting(RESETTING)
    // Somebody signed in changes only the own password here
    return w && user && !sameEmail(w.email, user.email) ? null : w
  })
  const [code, setCode] = useState('')
  const [proven, setProven] = useState(false) // the server has said that the code is right
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState<'submit' | 'resend' | null>(null)
  const [failure, setFailure] = useState<unknown>(null)
  const [resent, setResent] = useState(false)
  const [done, setDone] = useState(false)

  // The field appears after the page, too late for its autofocus attribute
  useEffect(() => { if (proven) document.getElementById('new-password')?.focus() }, [proven])

  const wait = (next: Waiting | null) => {
    write(RESETTING, next && JSON.stringify(next))
    setWaiting(next)
  }
  const attempt = async (run: () => Promise<void>, what: 'submit' | 'resend' = 'submit') => {
    setBusy(what)
    setFailure(null)
    setResent(false)
    try {
      await run()
    } catch (e) {
      setFailure(e)
    }
    setBusy(null)
  }
  const ask = async (address: string) => wait({ id: (await postReset({ email: address })).id, email: address })
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    void attempt(() => ask(email.trim()))
  }
  const resend = () => attempt(async () => {
    await ask(waiting!.email)
    setCode('')
    setResent(true)
  }, 'resend')
  const check = (e: React.FormEvent) => {
    e.preventDefault()
    void attempt(async () => {
      await postCheckReset({ id: waiting!.id, code })
      setProven(true)
    })
  }
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    void attempt(async () => {
      try {
        await reset({ id: waiting!.id, code, password })
      } catch (e) {
        // The code became too old meanwhile: only the step before can get a new one
        if (e instanceof ApiFailure && ['wrong_code', 'code_expired'].includes(e.code)) {
          setCode('')
          setProven(false)
        }
        throw e
      }
      forgetWaiting()
      setDone(true)
    })
  }
  const useOther = () => {
    setEmail(waiting!.email)
    setCode('')
    setPassword('')
    setProven(false)
    setFailure(null)
    setResent(false)
    wait(null)
  }

  if (done) return <Navigate to={from ?? '/'} replace />
  const error = failure !== null && (
    <p className="error" role="alert">
      <span>{explainFailure(failure)}</span>
      {failure instanceof ApiFailure && failure.code === 'no_account' && <>{' '}<Link className="link" to="/register" state={{ from }}>Tạo tài khoản</Link></>}
    </p>
  )
  const back = user
    ? <Link className="link" to={from ?? '/profile'}>Quay lại</Link>
    : <Link className="link" to="/login" state={{ from }}>Quay lại đăng nhập</Link>
  const leave = user ? back : <button className="link" disabled={!!busy} onClick={useOther}>Dùng email khác</button>
  return (
    <main className="sign-in">
      <Link to="/" className="brand-link"><Logo /> {BRAND}</Link>
      <h1>Đặt lại mật khẩu</h1>
      {waiting && proven ? (
        <>
          <p className="muted">Đổi mật khẩu xong, bạn sẽ bị đăng xuất trên các thiết bị khác.</p>
          <form onSubmit={submit}>
            {/* Tells password managers which account this is */}
            <input type="text" className="sr-only" value={waiting.email} readOnly tabIndex={-1} autoComplete="username" aria-hidden="true" />
            <PasswordField id="new-password" label="Mật khẩu mới" value={password} onChange={(e) => { setPassword(e.target.value); setFailure(null) }} isNew />
            {error}
            <button className="btn white big" disabled={!!busy} aria-busy={busy === 'submit'}>Đổi mật khẩu và đăng nhập</button>
          </form>
          {leave}
        </>
      ) : waiting ? (
        <>
          <p className="muted"><span>Mã gồm 6 số đã được gửi tới</span> <b translate="no">{waiting.email}</b></p>
          <form onSubmit={check}>
            <div>
              <label htmlFor="code">Mã xác nhận</label>
              <CodeInput id="code" value={code} onChange={(next) => { setCode(next); setFailure(null) }} autoFocus aria-describedby="code-hint" />
              <small id="code-hint" className="muted">Mã có hiệu lực 15 phút. Nếu không thấy email, hãy xem cả thư rác.</small>
            </div>
            {error}
            {resent && <p className="good" role="status">Đã gửi mã mới. Mã cũ không dùng được nữa.</p>}
            <button className="btn white big" disabled={!!busy} aria-busy={busy === 'submit'}>Xác nhận</button>
          </form>
          <button className="btn outline big" disabled={!!busy} aria-busy={busy === 'resend'} onClick={resend}>Gửi lại mã</button>
          {leave}
        </>
      ) : (
        <>
          <p className="muted">Nhập email của tài khoản. Chúng tôi sẽ gửi mã để bạn đặt mật khẩu mới.</p>
          <form onSubmit={send}>
            <label>Email<span className="field"><Mail size={16} /><input type="email" value={user?.email ?? email} onChange={(e) => { setEmail(e.target.value); setFailure(null) }} readOnly={!!user} required maxLength={254} autoComplete="username" autoFocus /></span></label>
            {error}
            <button className="btn white big" disabled={!!busy} aria-busy={busy === 'submit'}>Gửi mã</button>
          </form>
          {back}
        </>
      )}
    </main>
  )
}
