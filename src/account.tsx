import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { ConfirmEmail, DeleteAccount, Login, Profile, User } from '@schinese/shared'
import { SYNC_KEY } from './sync'
import { deleteMe, getSession, postConfirm, postLogin, postLogout, postLogoutAll } from './api'

/** The account last signed in on this device. The session itself is a cookie that scripts cannot read. */
const KEY = 'clw:account'

/** profile is unknown until the server has answered once. confirmed: the server has said so since the page was loaded. */
type Account = { user: User | null; profile?: Profile; confirmed?: boolean }

function remembered(): Account {
  try {
    const { id, email, profile } = JSON.parse(localStorage.getItem(KEY)!)
    if (typeof id !== 'string' || typeof email !== 'string') return { user: null }
    const whole = ['first', 'last', 'avatar'].every((k) => typeof profile?.[k] === 'string')
    return { user: { id, email }, profile: whole ? profile : undefined }
  } catch {
    return { user: null }
  }
}

function remember({ user, profile }: Account) {
  try {
    if (!user) return localStorage.removeItem(KEY)
    try {
      localStorage.setItem(KEY, JSON.stringify({ id: user.id, email: user.email, profile }))
    } catch {
      // The picture may not fit any more; being signed in matters more
      localStorage.setItem(KEY, JSON.stringify({ id: user.id, email: user.email }))
    }
  } catch {}
}

/** For after a session has ended. A fresh load leaves nothing of the account in memory. */
function leave() {
  remember({ user: null })
  location.assign('/')
}

function useAccountValue() {
  const [{ user, profile, confirmed = false }, setAccount] = useState(remembered)
  const changes = useRef(0) // counts everything that makes an answer on its way outdated

  const change = useCallback((next: Account) => {
    changes.current++
    setAccount(next)
    remember(next)
  }, [])

  /** Asks the server who is signed in. Also needed after the way through Google, which this page does not see. */
  const refresh = useCallback(async () => {
    const before = changes.current
    const session = await getSession()
    if (changes.current === before) change({ ...session, confirmed: true })
    return session
  }, [change])

  // Without a remembered account only the sign-in pages ask the server, so the start page also works while it is stopped
  useEffect(() => {
    if (remembered().user) refresh().catch(() => {}) // offline: keep showing the remembered account
  }, [refresh])

  /** Signing in answers with the person only; the profile follows. */
  const enter = (next: User | null) => {
    change({ user: next })
    refresh().catch(() => {})
  }

  return {
    user,
    profile,
    confirmed,
    refresh,
    login: async (body: Login) => enter((await postLogin(body)).user),
    /** Last step of registering; the first, postRegister(), signs nobody in. */
    confirm: async (body: ConfirmEmail) => enter((await postConfirm(body)).user),
    /** Pages use signOut() of the store, which sends unsent changes first. forget removes the data from this browser. */
    logout: async (everywhere: boolean, forget: () => void) => {
      await (everywhere ? postLogoutAll() : postLogout())
      forget()
      leave()
    },
    remove: async (body: DeleteAccount) => {
      await deleteMe(body)
      // The progress here belongs to nobody now; the next account to sign in takes it over
      try { localStorage.removeItem(SYNC_KEY) } catch {}
      leave()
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
