import { z } from 'zod'

const Email = z.string().trim().toLowerCase().max(254).pipe(z.email())

/** The register page states the minimum in words: change both together. */
export const Register = z.object({ email: Email, password: z.string().min(10).max(200) })
export type Register = z.infer<typeof Register>

/** No minimum here, so that a short password is simply a wrong one. */
export const Login = z.object({ email: Email, password: z.string().min(1).max(200) })
export type Login = z.infer<typeof Login>

export const User = z.object({ id: z.uuid(), email: z.string() })
export type User = z.infer<typeof User>

/** user is null when signed out. */
export const Session = z.object({ user: User.nullable() })
export type Session = z.infer<typeof Session>
