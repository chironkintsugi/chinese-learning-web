import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Login, Register, User } from '@schinese/shared'
import { getSession, postLogin, postLogout, postRegister } from './api'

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

  // Without a remembered account the server is not asked, so the start page also works while it is stopped
  useEffect(() => {
    if (!remembered()) return
    const before = changes.current
    getSession().then(
      ({ user }) => { if (changes.current === before) change(user) },
      () => {}, // offline: keep showing the remembered account
    )
  }, [change])

  return {
    user,
    login: async (body: Login) => change((await postLogin(body)).user),
    register: async (body: Register) => change((await postRegister(body)).user),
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
