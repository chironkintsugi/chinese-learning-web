import { useEffect, useState } from 'react'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { useAccount } from '../account'
import { explain, explainFailure, GOOGLE_SIGN_IN, postRegister } from '../api'
import ConfirmEmail from '../components/ConfirmEmail'
import GoogleLogo from '../components/GoogleLogo'
import { Logo } from '../components/Sidebar'
import { BRAND } from '../data'

/** The page somebody wanted has to survive the way through Google, which loads the app anew. */
const FROM = 'clw:from'
/** Who waits for a code: phones often reload the page while somebody reads the mail. */
const WAITING = 'clw:waiting'
type Waiting = { id: string; email: string }

const read = (key: string) => {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}
const write = (key: string, value: string | null) => {
  try {
    if (value) sessionStorage.setItem(key, value)
    else sessionStorage.removeItem(key)
  } catch {}
}
function readWaiting(): Waiting | null {
  try {
    const w = JSON.parse(read(WAITING) ?? 'null')
    return typeof w?.id === 'string' && typeof w.email === 'string' ? w : null
  } catch {
    return null
  }
}

export default function SignIn({ mode }: { mode: 'login' | 'register' }) {
  const { user, login, refresh } = useAccount()
  const [form, setForm] = useState({ email: '', password: '' })
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [params] = useSearchParams()
  // ?error=: the server sends the browser back here when Google did not work out
  const [error, setError] = useState(() => (params.has('error') ? explain(params.get('error')!) : ''))
  const [google, setGoogle] = useState(false)
  const { state } = useLocation() // { from }: the page somebody wanted before being sent here
  const [from] = useState<string | null>(() => state?.from ?? read(FROM))
  const [waiting, setWaiting] = useState(readWaiting)
  const isNew = mode === 'register'
  const edit = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => { setForm({ ...form, [k]: e.target.value }); setError('') }

  // Which buttons to show, and whether Google has just signed somebody in
  useEffect(() => {
    let left = false
    refresh().then(({ providers }) => { if (!left) setGoogle(!!providers?.includes('google')) }, () => {})
    return () => { left = true }
  }, [refresh])
  useEffect(() => {
    if (!user) return
    write(FROM, null)
    write(WAITING, null)
  }, [user])

  const wait = (next: Waiting | null) => {
    write(WAITING, next && JSON.stringify(next))
    setWaiting(next)
  }
  const register = async () => {
    const { id } = await postRegister(form)
    wait({ id, email: form.email.trim() })
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await (isNew ? register() : login(form))
    } catch (e) {
      setError(explainFailure(e))
    }
    setBusy(false)
  }

  // Also the way out after signing in
  if (user) return <Navigate to={from ?? '/'} replace />
  if (isNew && waiting) {
    return (
      <main className="sign-in">
        <Link to="/" className="brand-link"><Logo /> {BRAND}</Link>
        <ConfirmEmail
          {...waiting}
          onResend={form.password ? register : undefined}
          onBack={() => { setForm({ ...form, email: waiting.email }); wait(null) }}
        />
      </main>
    )
  }
  return (
    <main className="sign-in">
      <Link to="/" className="brand-link"><Logo /> {BRAND}</Link>
      <h1>{isNew ? 'Tạo tài khoản' : 'Đăng nhập'}</h1>
      <p className="muted">Tài khoản chưa đồng bộ tiến độ. Dữ liệu học vẫn chỉ nằm trên máy này.</p>
      <form onSubmit={submit}>
        <label>Email<span className="field"><Mail size={16} /><input type="email" value={form.email} onChange={edit('email')} required maxLength={254} autoComplete="username" /></span></label>
        <div>
          <label htmlFor="password">Mật khẩu</label>
          <span className="field">
            <LockKeyhole size={16} />
            <input
              id="password" type={visible ? 'text' : 'password'} value={form.password} onChange={edit('password')}
              required minLength={isNew ? 10 : undefined} maxLength={200} autoComplete={isNew ? 'new-password' : 'current-password'}
              aria-describedby={isNew ? 'password-hint' : undefined}
            />
            <button type="button" className="icon-btn" aria-label="Hiện mật khẩu" aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={16} /> : <Eye size={16} />}</button>
          </span>
          {isNew && <small id="password-hint" className="muted">Ít nhất 10 ký tự. Hiện chưa có cách lấy lại mật khẩu, nên hãy cất mật khẩu cẩn thận.</small>}
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn white big" disabled={busy}>{isNew ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
      </form>
      {google && <a className="btn outline big" href={GOOGLE_SIGN_IN} onClick={() => write(FROM, from)}><GoogleLogo /> Tiếp tục với Google</a>}
      <p>
        <span className="muted">{isNew ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}</span>{' '}
        <Link className="link" to={isNew ? '/login' : '/register'} state={from ? { from } : null}>{isNew ? 'Đăng nhập' : 'Tạo tài khoản'}</Link>
      </p>
    </main>
  )
}
