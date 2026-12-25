import { useEffect, useState } from 'react'
import { LockKeyhole, LogOut, UserRoundX } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import type { Session } from '@schinese/shared'
import { useAccount } from '../account'
import { deleteGoogle, explain, explainFailure, GOOGLE_LINK, googleConfirm } from '../api'
import { tr } from '../i18n'
import { useStore } from '../store'
import DeleteAccountDialog from './DeleteAccountDialog'
import GoogleLogo from './GoogleLogo'
import PasswordDialog from './PasswordDialog'

/** Two sections of the profile page: ways to sign in, and leaving. Only the server knows the answer, so nothing shows while it cannot be reached. */
export default function SignInMethods() {
  const { refresh } = useAccount()
  const { signOut } = useStore()
  const [params, setParams] = useSearchParams()
  const [session, setSession] = useState<Session | null>(null)
  const [busy, setBusy] = useState(false)
  // The way through Google ends here with ?google=linked, ?confirmed= or ?error=
  const [note, setNote] = useState(() => (
    params.has('error') ? { ok: false, text: explain(params.get('error')!) }
      : params.get('google') === 'linked' ? { ok: true, text: 'Đã liên kết Google.' } : null
  ))

  const confirmed = params.get('confirmed')
  const [dialog, setDialog] = useState(confirmed)
  const [leaveError, setLeaveError] = useState('')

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

  const close = () => {
    setDialog(null)
    // Or a reload would open the dialog again
    if (confirmed) setParams({}, { replace: true })
  }
  const passwordChanged = () => {
    close()
    setNote({ ok: true, text: session?.signIn?.password ? 'Đã đổi mật khẩu. Các thiết bị khác đã bị đăng xuất.' : 'Đã đặt mật khẩu. Các thiết bị khác đã bị đăng xuất.' })
    setSession((s) => s?.signIn ? { ...s, signIn: { ...s.signIn, password: true } } : s)
  }
  const leaveAll = async () => {
    if (!confirm(tr('Đăng xuất khỏi mọi trình duyệt và thiết bị, kể cả máy này?'))) return
    setBusy(true)
    setLeaveError('')
    try {
      if (!await signOut(true)) setBusy(false)
    } catch (e) {
      setLeaveError(explainFailure(e))
      setBusy(false)
    }
  }

  const methods = session?.signIn
  if (!methods) return null
  const offered = session.providers?.includes('google')
  return (
    <>
      <section>
        <h2>Cách đăng nhập</h2>
        <p className="muted">Những cách bạn có thể dùng để vào tài khoản này.</p>
        <ul className="sign-in-methods">
          <li className="row">
            <LockKeyhole size={16} />
            <div className="grow"><div>Mật khẩu</div><small className="muted">{methods.password ? 'Đã đặt' : 'Chưa có'}</small></div>
            {methods.password
              ? <button className="btn outline" onClick={() => setDialog('password')}>Đổi mật khẩu</button>
              : <a className="btn outline" href={googleConfirm('password')}>Đặt mật khẩu</a>}
          </li>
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
        {!methods.password && <p className="muted">Google là cách đăng nhập duy nhất nên chưa thể hủy. Để đặt mật khẩu, bạn cần đăng nhập lại bằng Google.</p>}
        <p role="status" className={note?.ok ? 'good' : 'error'}>{note?.text}</p>
      </section>
      <section>
        <h2>Tài khoản</h2>
        <p className="muted">Hãy đăng xuất khỏi mọi thiết bị nếu bạn từng đăng nhập ở máy lạ hoặc bị mất máy.</p>
        <div className="row wrap data-actions">
          <button className="btn outline tall" disabled={busy} onClick={leaveAll}><LogOut size={14} /> Đăng xuất khỏi mọi thiết bị</button>
          <button className="btn outline tall danger" onClick={() => setDialog('delete')}><UserRoundX size={14} /> Xóa tài khoản</button>
        </div>
        {leaveError && <p className="error" role="alert">{leaveError}</p>}
      </section>
      {dialog === 'password' && <PasswordDialog hasPassword={methods.password} onClose={close} onDone={passwordChanged} />}
      {dialog === 'delete' && <DeleteAccountDialog hasPassword={methods.password} confirmed={confirmed === 'delete'} onClose={close} />}
    </>
  )
}
