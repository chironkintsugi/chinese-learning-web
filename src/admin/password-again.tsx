import { useEffect, useState } from 'react'
import { useAccount } from '../account'
import PasswordField from '../components/PasswordField'
import { hasCode, postPasswordAgain, useAsk } from './api'

const ID = 'password-again'

/**
 * For changes that the server makes only after the password was typed again; it remembers that for ten minutes.
 * Give run() to a ConfirmDialog and put field into it: the dialog stays open and asks only if it has to.
 */
export function usePasswordAgain() {
  const { user } = useAccount()
  const ask = useAsk()
  const [asked, setAsked] = useState(false)
  const [password, setPassword] = useState('')
  useEffect(() => { if (asked) document.getElementById(ID)?.focus() }, [asked])

  const run = async (change: () => Promise<unknown>) => {
    try {
      if (asked) await ask(postPasswordAgain({ password }))
      await ask(change())
    } catch (e) {
      if (!hasCode(e, 'password_needed')) throw e
      setAsked(true)
      return false
    }
  }
  const field = asked && (
    <>
      <p>Nhập lại mật khẩu của bạn để tiếp tục. Trong 10 phút tới, trình duyệt này không hỏi lại.</p>
      {/* Tells password managers which account this is */}
      <input type="text" className="sr-only" value={user?.email ?? ''} readOnly tabIndex={-1} autoComplete="username" aria-hidden="true" />
      <PasswordField id={ID} label="Mật khẩu của bạn" value={password} onChange={(e) => setPassword(e.target.value)} />
    </>
  )
  return { run, field }
}
