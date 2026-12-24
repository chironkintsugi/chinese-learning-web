import { z } from 'zod'

export const Email = z.string().trim().toLowerCase().max(254).pipe(z.email())

/** The register page states the minimum in words: change both together. */
export const Register = z.object({ email: Email, password: z.string().min(10).max(200) })
export type Register = z.infer<typeof Register>

/** Answer to Register: the account exists only after the code from the email came back with this id. */
export const Registration = z.object({ id: z.uuid() })
export type Registration = z.infer<typeof Registration>

/** Asks for a new code; the old one stops working. */
export const ResendCode = Registration
export type ResendCode = Registration

export const ConfirmEmail = z.object({ id: z.uuid(), code: z.string().trim().regex(/^\d{6}$/) })
export type ConfirmEmail = z.infer<typeof ConfirmEmail>

/** No minimum here, so that a short password is simply a wrong one. */
export const Login = z.object({ email: Email, password: z.string().min(1).max(200) })
export type Login = z.infer<typeof Login>

export const User = z.object({ id: z.uuid(), email: z.string() })
export type User = z.infer<typeof User>

/** user is null when signed out. Only GET /session fills in the rest. */
export const Session = z.object({
  user: User.nullable(),
  /** Outside ways to sign in that this server is set up for. */
  providers: z.array(z.enum(['google'])).optional(),
  /** How this account can sign in; google is the address at Google, null when not linked. */
  signIn: z.object({ password: z.boolean(), google: z.string().nullable() }).optional(),
})
export type Session = z.infer<typeof Session>
