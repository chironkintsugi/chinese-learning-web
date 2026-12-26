/** What the sign-in pages keep until somebody is signed in, for this tab only. */

/** The page somebody wanted has to survive the way through Google, which loads the app anew. */
export const FROM = 'clw:from'
/** Who waits for a code: phones often reload the page while somebody reads the mail. */
export const WAITING = 'clw:waiting'
/** The same for a new password. */
export const RESETTING = 'clw:resetting'
export type Waiting = { id: string; email: string }

export const read = (key: string) => {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}
export const write = (key: string, value: string | null) => {
  try {
    if (value) sessionStorage.setItem(key, value)
    else sessionStorage.removeItem(key)
  } catch {}
}
export function readWaiting(key: string): Waiting | null {
  try {
    const w = JSON.parse(read(key) ?? 'null')
    return typeof w?.id === 'string' && typeof w.email === 'string' ? w : null
  } catch {
    return null
  }
}
/** After signing in, in whatever way. */
export const forgetWaiting = () => [FROM, WAITING, RESETTING].forEach((key) => write(key, null))

export const sameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()
