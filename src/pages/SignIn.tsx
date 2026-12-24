import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAccount } from '../account'
import { ApiFailure } from '../api'
import { Logo } from '../components/Sidebar'
import { BRAND } from '../data'

function explain(e: unknown) {
  const { code, fields } = e instanceof ApiFailure ? e : new ApiFailure('unreachable')
  if (code === 'invalid_credentials') return 'Email hoặc mật khẩu không đúng.'
  if (code === 'email_taken') return 'Email này đã có tài khoản. Hãy đăng nhập.'
  if (code === 'too_many_requests') return 'Bạn đã thử quá nhiều lần. Hãy đợi một lúc rồi thử lại.'
  if (code === 'invalid_input') return fields.includes('email') ? 'Email chưa đúng. Hãy kiểm tra lại.' : 'Mật khẩu cần từ 10 đến 200 ký tự.'
  return 'Không kết nối được máy chủ. Hãy thử lại sau.'
}

export default function SignIn({ mode }: { mode: 'login' | 'register' }) {
  const { user, login, register } = useAccount()
  const [form, setForm] = useState({ email: '', password: '' })
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const { state } = useLocation() // { from }: the page somebody wanted before being sent here
  const isNew = mode === 'register'
  const edit = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => { setForm({ ...form, [k]: e.target.value }); setError('') }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await (isNew ? register(form) : login(form))
    } catch (e) {
      setError(explain(e))
      setBusy(false)
    }
  }

  // Also the way out after signing in
  if (user) return <Navigate to={state?.from ?? '/'} replace />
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
      <p>
        <span className="muted">{isNew ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}</span>{' '}
        <Link className="link" to={isNew ? '/login' : '/register'} state={state}>{isNew ? 'Đăng nhập' : 'Tạo tài khoản'}</Link>
      </p>
    </main>
  )
}
