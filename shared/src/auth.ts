import { z } from 'zod'
import { Profile } from './profile.ts'

export const Email = z.string().trim().toLowerCase().max(254).pipe(z.email())

/** The web app states the minimum in words: change both together. */
export const NewPassword = z.string().min(10).max(200)

export const Register = z.object({ email: Email, password: NewPassword })
export type Register = z.infer<typeof Register>

/** Answer to Register: the account exists only after the code from the email came back with this id. */
export const Registration = z.object({ id: z.uuid() })
export type Registration = z.infer<typeof Registration>

/** Asks for a new code; the old one stops working. */
export const ResendCode = Registration
export type ResendCode = Registration

export const ConfirmEmail = z.object({ id: z.uuid(), code: z.string().trim().regex(/^\d{6}$/) })
export type ConfirmEmail = z.infer<typeof ConfirmEmail>

/** Asks for a code to set a new password. */
export const AskReset = z.object({ email: Email })
export type AskReset = z.infer<typeof AskReset>

/** Answer to AskReset: the code from the email works only together with this id. */
export const PasswordReset = z.object({ id: z.uuid() })
export type PasswordReset = z.infer<typeof PasswordReset>

/** Asks whether a code is right before a password is chosen. It stays valid for ConfirmReset. */
export const CheckReset = ConfirmEmail
export type CheckReset = ConfirmEmail

export const ConfirmReset = ConfirmEmail.extend({ password: NewPassword })
export type ConfirmReset = z.infer<typeof ConfirmReset>

/** No minimum here, so that a short password is simply a wrong one. */
export const Login = z.object({ email: Email, password: z.string().min(1).max(200) })
export type Login = z.infer<typeof Login>

export const User = z.object({ id: z.uuid(), email: z.string() })
export type User = z.infer<typeof User>

/** What somebody may do in the admin area. Learners have no role; an admin may do everything that an editor may. */
export const Role = z.enum(['editor', 'admin'])
export type Role = z.infer<typeof Role>

/** user is null when signed out. Only GET /session fills in the rest. */
export const Session = z.object({
  user: User.nullable(),
  /** Outside ways to sign in that this server is set up for. */
  providers: z.array(z.enum(['google'])).optional(),
  /** How this account can sign in; google is the address at Google, null when not linked. */
  signIn: z.object({ password: z.boolean(), google: z.string().nullable() }).optional(),
  profile: Profile.optional(),
  /** null for a learner. */
  role: Role.nullable().optional(),
})
export type Session = z.infer<typeof Session>

/** current is missing when the account has no password yet; then a recent sign-in with Google is needed. */
export const ChangePassword = z.object({ current: z.string().max(200).optional(), password: NewPassword })
export type ChangePassword = z.infer<typeof ChangePassword>

/** password is missing when the account has none; then a recent sign-in with Google is needed. */
export const DeleteAccount = z.object({ password: z.string().max(200).optional() })
export type DeleteAccount = z.infer<typeof DeleteAccount>

/** What somebody without a password confirms at Google, and gets back to on the profile page. */
export const Confirming = z.enum(['password', 'delete'])
export type Confirming = z.infer<typeof Confirming>
