import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { ConfirmEmail, Login, User } from '@schinese/shared'
import { getSession, postConfirm, postLogin, postLogout } from './api'

/** The account last signed in on this device. The session itself is a cookie that scripts cannot read. */
const KEY = 'clw:account'

function remembered(): User | null {
  try {
    const user = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return typeof user?.id === 'string' && typeof user.email === 'string' ? user : null
  } catch {
    return null
  }
}

function useAccountValue() {
  const [user, setUser] = useState(remembered)
  const changes = useRef(0) // counts sign-ins and sign-outs

  const change = useCallback((next: User | null) => {
    changes.current++
    setUser(next)
    try {
      if (next) localStorage.setItem(KEY, JSON.stringify({ id: next.id, email: next.email }))
      else localStorage.removeItem(KEY)
    } catch {}
  }, [])

  /** Asks the server who is signed in. Also needed after the way through Google, which this page does not see. */
  const refresh = useCallback(async () => {
    const before = changes.current
    const session = await getSession()
    if (changes.current === before) change(session.user)
    return session
  }, [change])

  // Without a remembered account only the sign-in pages ask the server, so the start page also works while it is stopped
  useEffect(() => {
    if (remembered()) refresh().catch(() => {}) // offline: keep showing the remembered account
  }, [refresh])

  return {
    user,
    refresh,
    login: async (body: Login) => change((await postLogin(body)).user),
    /** Last step of registering; the first, postRegister(), signs nobody in. */
    confirm: async (body: ConfirmEmail) => change((await postConfirm(body)).user),
    logout: async () => {
      await postLogout()
      try {
        localStorage.removeItem(KEY)
      } catch {}
      // A fresh load leaves nothing of the account in memory
      location.assign('/')
    },
  }
}

const Ctx = createContext<ReturnType<typeof useAccountValue> | null>(null)

export function AccountProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useAccountValue()}>{children}</Ctx.Provider>
}

export function useAccount() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAccount needs AccountProvider')
  return v
}
