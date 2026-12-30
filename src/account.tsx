import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import type { ConfirmEmail, ConfirmReset, DeleteAccount, Login, Profile, Role, User } from '@schinese/shared'
import { SYNC_KEY } from './sync'
import { deleteMe, getSession, postConfirm, postConfirmReset, postLogin, postLogout, postLogoutAll } from './api'

/** The account last signed in on this device. The session itself is a cookie that scripts cannot read. */
const KEY = 'clw:account'

/**
 * profile and role are unknown until the server has answered once. confirmed: the server has said so since the page was loaded.
 * role is remembered only so that the right menu shows at once; what somebody may do is decided by the server alone.
 */
type Account = { user: User | null; profile?: Profile; role?: Role | null; confirmed?: boolean }

function remembered(): Account {
  try {
    const { id, email, profile, role } = JSON.parse(localStorage.getItem(KEY)!)
    if (typeof id !== 'string' || typeof email !== 'string') return { user: null }
    const whole = ['first', 'last', 'avatar'].every((k) => typeof profile?.[k] === 'string')
    return { user: { id, email }, profile: whole ? profile : undefined, role: role === 'editor' || role === 'admin' ? role : undefined }
  } catch {
    return { user: null }
  }
}

function remember({ user, profile, role }: Account) {
  try {
    if (!user) return localStorage.removeItem(KEY)
    try {
      localStorage.setItem(KEY, JSON.stringify({ id: user.id, email: user.email, role: role ?? undefined, profile }))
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
  const [{ user, profile, role, confirmed = false }, setAccount] = useState(remembered)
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

  /** Signing in answers with the person only. The store asks for the rest, as it does for a remembered account. */
  const enter = (next: User | null) => change({ user: next })

  return {
    user,
    profile,
    role,
    confirmed,
    refresh,
    login: async (body: Login) => enter((await postLogin(body)).user),
    /** Last step of registering; the first, postRegister(), signs nobody in. */
    confirm: async (body: ConfirmEmail) => enter((await postConfirm(body)).user),
    /** Last step of a forgotten password; before it come postReset() and postCheckReset(). Every other session of the account ends. */
    reset: async (body: ConfirmReset) => enter((await postConfirmReset(body)).user),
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
