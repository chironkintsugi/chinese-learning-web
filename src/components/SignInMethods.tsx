import { useEffect, useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import type { Session } from '@schinese/shared'
import { useAccount } from '../account'
import { deleteGoogle, explain, explainFailure, GOOGLE_LINK } from '../api'
import { tr } from '../i18n'
import GoogleLogo from './GoogleLogo'

/** Section of the profile page. Only the server knows the answer, so nothing shows while it cannot be reached. */
export default function SignInMethods() {
  const { refresh } = useAccount()
  const [params] = useSearchParams()
  const [session, setSession] = useState<Session | null>(null)
  const [busy, setBusy] = useState(false)
  // The way through Google ends here with ?google=linked or ?error=
  const [note, setNote] = useState(() => (
    params.has('error') ? { ok: false, text: explain(params.get('error')!) }
      : params.get('google') === 'linked' ? { ok: true, text: 'Đã liên kết Google.' } : null
  ))

  useEffect(() => {
    let left = false
    refresh().then((s) => { if (!left) setSession(s) }, () => {})
    return () => { left = true }
  }, [refresh])

  const unlink = async () => {
    if (!confirm(tr('Hủy liên kết Google? Nếu sau này bạn đăng nhập bằng Google với cùng email, tài khoản sẽ được liên kết lại.'))) return
    setBusy(true)
    try {
      await deleteGoogle()
      setSession((s) => s?.signIn ? { ...s, signIn: { ...s.signIn, google: null } } : s)
      setNote({ ok: true, text: 'Đã hủy liên kết Google.' })
    } catch (e) {
      setNote({ ok: false, text: explainFailure(e) })
    }
    setBusy(false)
  }

  const methods = session?.signIn
  if (!methods) return null
  const offered = session.providers?.includes('google')
  return (
    <section>
      <h2>Cách đăng nhập</h2>
      <p className="muted">Những cách bạn có thể dùng để vào tài khoản này.</p>
      <ul className="sign-in-methods">
        <li className="row"><LockKeyhole size={16} /><span className="grow">Mật khẩu</span><span className="muted">{methods.password ? 'Đã đặt' : 'Chưa có'}</span></li>
        {(offered || methods.google) && (
          <li className="row">
            <GoogleLogo />
            <div className="grow clip">
              <div translate="no">Google</div>
              {methods.google ? <small className="muted" translate="no">{methods.google}</small> : <small className="muted">Chưa liên kết</small>}
            </div>
            {methods.google
              ? methods.password && <button className="btn outline" disabled={busy} onClick={unlink}>Hủy liên kết</button>
              : <a className="btn outline" href={GOOGLE_LINK}>Liên kết</a>}
          </li>
        )}
      </ul>
      {!methods.password && <p className="muted">Đây là cách đăng nhập duy nhất nên chưa thể hủy. Tính năng đặt mật khẩu cho tài khoản này chưa có.</p>}
      <p role="status" className={note?.ok ? 'good' : 'error'}>{note?.text}</p>
    </section>
  )
}
