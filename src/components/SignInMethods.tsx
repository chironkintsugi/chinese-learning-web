import { useEffect, useState } from 'react'
import { LockKeyhole, LogOut, UserRoundX } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import type { Session } from '@schinese/shared'
import { useAccount } from '../account'
import { deleteGoogle, explain, GOOGLE_LINK, googleConfirm } from '../api'
import { useToast } from '../toast'
import AwayLink from './AwayLink'
import ConfirmDialog from './ConfirmDialog'
import DeleteAccountDialog from './DeleteAccountDialog'
import GoogleLogo from './GoogleLogo'
import PasswordDialog from './PasswordDialog'
import SignOutDialog from './SignOutDialog'

/** Two sections of the profile page: ways to sign in, and leaving. Only the server knows the answer. */
export default function SignInMethods() {
  const { refresh } = useAccount()
  const [params, setParams] = useSearchParams()
  const [session, setSession] = useState<Session | null>(null)
  // The way through Google ends here with ?google=linked, ?confirmed= or ?error=
  const [problem, setProblem] = useState(() => (params.has('error') ? explain(params.get('error')!) : null))
  const toast = useToast()
  const linked = params.get('google') === 'linked'
  useEffect(() => {
    if (!linked) return
    toast({ text: 'Đã liên kết Google.' })
    setParams({}, { replace: true })
  }, [linked, toast, setParams])

  const confirmed = params.get('confirmed')
  const [dialog, setDialog] = useState(confirmed)

  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let left = false
    refresh().then((s) => { if (!left) setSession(s) }, () => { if (!left) setFailed(true) })
    return () => { left = true }
  }, [refresh, attempt])

  const unlink = async () => {
    await deleteGoogle()
    setSession((s) => s?.signIn ? { ...s, signIn: { ...s.signIn, google: null } } : s)
    setProblem(null)
    toast({ text: 'Đã hủy liên kết Google.' })
  }

  const close = () => {
    setDialog(null)
    // Or a reload would open the dialog again
    if (confirmed) setParams({}, { replace: true })
  }
  const passwordChanged = () => {
    close()
    setProblem(null)
    toast({ text: session?.signIn?.password ? 'Đã đổi mật khẩu. Các thiết bị khác đã bị đăng xuất.' : 'Đã đặt mật khẩu. Các thiết bị khác đã bị đăng xuất.' })
    setSession((s) => s?.signIn ? { ...s, signIn: { ...s.signIn, password: true } } : s)
  }

  const methods = session?.signIn
  if (failed && !methods) {
    return (
      <section>
        <h2>Cách đăng nhập</h2>
        <p className="muted">Chưa tải được phần này từ tài khoản. Hãy kiểm tra kết nối.</p>
        <button className="btn outline retry" onClick={() => { setFailed(false); setAttempt(attempt + 1) }}>Thử lại</button>
      </section>
    )
  }
  if (!methods) {
    return (
      <section role="status" aria-label="Đang tải cách đăng nhập">
        <i className="skeleton" style={{ width: 120 }} />
        <i className="skeleton tall" />
        <i className="skeleton tall" />
      </section>
    )
  }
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
              : <AwayLink className="btn outline" href={googleConfirm('password')}>Đặt mật khẩu</AwayLink>}
          </li>
          {(offered || methods.google) && (
            <li className="row">
              <GoogleLogo />
              <div className="grow clip">
                <div translate="no">Google</div>
                {methods.google ? <small className="muted" translate="no">{methods.google}</small> : <small className="muted">Chưa liên kết</small>}
              </div>
              {methods.google
                ? methods.password && <button className="btn outline" onClick={() => setDialog('unlink')}>Hủy liên kết</button>
                : <AwayLink className="btn outline" href={GOOGLE_LINK}>Liên kết</AwayLink>}
            </li>
          )}
        </ul>
        {!methods.password && <p className="muted">Google là cách đăng nhập duy nhất nên chưa thể hủy. Để đặt mật khẩu, bạn cần đăng nhập lại bằng Google.</p>}
        <p role="status" className="error">{problem}</p>
      </section>
      <section>
        <h2>Tài khoản</h2>
        <p className="muted">Hãy đăng xuất khỏi mọi thiết bị nếu bạn từng đăng nhập ở máy lạ hoặc bị mất máy.</p>
        <div className="row wrap data-actions">
          <button className="btn outline tall" onClick={() => setDialog('leave')}><LogOut size={14} /> Đăng xuất khỏi mọi thiết bị</button>
          <button className="btn outline tall danger" onClick={() => setDialog('delete')}><UserRoundX size={14} /> Xóa tài khoản</button>
        </div>
      </section>
      {dialog === 'password' && <PasswordDialog hasPassword={methods.password} onClose={close} onDone={passwordChanged} />}
      {dialog === 'unlink' && (
        <ConfirmDialog title="Hủy liên kết Google?" item={methods.google ?? undefined} action="Hủy liên kết" run={unlink} onClose={close}>
          <p>Bạn sẽ đăng nhập bằng mật khẩu. Nếu sau này bạn đăng nhập bằng Google với cùng email, tài khoản sẽ được liên kết lại.</p>
        </ConfirmDialog>
      )}
      {dialog === 'leave' && <SignOutDialog everywhere onClose={close} />}
      {dialog === 'delete' && <DeleteAccountDialog hasPassword={methods.password} confirmed={confirmed === 'delete'} onClose={close} />}
    </>
  )
}
