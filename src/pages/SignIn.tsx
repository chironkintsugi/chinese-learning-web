import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { useAccount } from '../account'
import { explain, explainFailure, GOOGLE_SIGN_IN, postRegister } from '../api'
import AwayLink from '../components/AwayLink'
import ConfirmEmail from '../components/ConfirmEmail'
import GoogleLogo from '../components/GoogleLogo'
import PasswordField from '../components/PasswordField'
import { Logo } from '../components/Sidebar'
import { BRAND } from '../data'
import { forgetWaiting, FROM, read, readWaiting, RESETTING, sameEmail, WAITING, write, type Waiting } from '../sign-in'
import { useStore } from '../store'

export default function SignIn({ mode }: { mode: 'login' | 'register' }) {
  const { user, login, refresh } = useAccount()
  const { sessionEnded } = useStore()
  const [form, setForm] = useState({ email: '', password: '' })
  const [busy, setBusy] = useState(false)
  const [params] = useSearchParams()
  // ?error=: the server sends the browser back here when Google did not work out
  const [error, setError] = useState(() => (params.has('error') ? explain(params.get('error')!) : ''))
  const [google, setGoogle] = useState(false)
  const { state } = useLocation() // { from }: the page somebody wanted before being sent here
  const [from] = useState<string | null>(() => state?.from ?? read(FROM))
  const [waiting, setWaiting] = useState(() => readWaiting(WAITING))
  const isNew = mode === 'register'
  const edit = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => { setForm({ ...form, [k]: e.target.value }); setError('') }

  // Which buttons to show, and whether Google has just signed somebody in
  useEffect(() => {
    let left = false
    refresh().then(({ providers }) => { if (!left) setGoogle(!!providers?.includes('google')) }, () => {})
    return () => { left = true }
  }, [refresh])
  useEffect(() => {
    if (user) forgetWaiting()
  }, [user])

  const wait = (next: Waiting | null) => {
    write(WAITING, next && JSON.stringify(next))
    setWaiting(next)
  }
  const register = async () => {
    const { id } = await postRegister(form)
    wait({ id, email: form.email.trim() })
  }

  /** A code that waits is for another address than the one typed here: start over with this one. */
  const forgot = () => {
    const asked = readWaiting(RESETTING)
    if (asked && form.email.trim() && !sameEmail(asked.email, form.email)) write(RESETTING, null)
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
          onBack={() => { setForm({ ...form, email: waiting.email }); wait(null) }}
        />
      </main>
    )
  }
  return (
    <main className="sign-in">
      <Link to="/" className="brand-link"><Logo /> {BRAND}</Link>
      <h1>{isNew ? 'Tạo tài khoản' : 'Đăng nhập'}</h1>
      <p className="muted">{sessionEnded && !isNew ? 'Phiên đăng nhập đã hết. Hãy đăng nhập lại để học tiếp; tiến độ vẫn còn trong trình duyệt này.' : 'Tiến độ học được đồng bộ giữa các thiết bị bạn đăng nhập.'}</p>
      <form onSubmit={submit}>
        <label>Email<span className="field"><Mail size={16} /><input type="email" value={form.email} onChange={edit('email')} required maxLength={254} autoComplete="username" /></span></label>
        <PasswordField id="password" label="Mật khẩu" value={form.password} onChange={edit('password')} isNew={isNew} />
        {!isNew && <Link className="link" to="/reset-password" state={{ from, email: form.email.trim() }} onClick={forgot}>Quên mật khẩu?</Link>}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn white big" disabled={busy} aria-busy={busy}>{isNew ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
      </form>
      {google && <AwayLink className="btn outline big" href={GOOGLE_SIGN_IN} onClick={() => write(FROM, from)}><GoogleLogo /> Tiếp tục với Google</AwayLink>}
      <p>
        <span className="muted">{isNew ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}</span>{' '}
        <Link className="link" to={isNew ? '/login' : '/register'} state={from ? { from } : null}>{isNew ? 'Đăng nhập' : 'Tạo tài khoản'}</Link>
      </p>
    </main>
  )
}
