import { z } from 'zod'

export const Name = z.string().trim().max(40)
/** A small picture as a data URL, '' for none. 200 KB is far more than the 192 px square the web app makes. */
export const Avatar = z.string().max(200 * 1024).regex(/^(data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*)?$/)

export const Profile = z.object({
  first: z.string(),
  last: z.string(),
  avatar: z.string(),
  /** false until the learner has saved a profile in the account; a name may still come from Google. */
  saved: z.boolean(),
})
export type Profile = z.infer<typeof Profile>

/** Only the fields to change. */
export const ProfileChange = z.object({ first: Name, last: Name, avatar: Avatar }).partial()
  .refine((change) => Object.keys(change).length > 0, 'Nothing to change')
export type ProfileChange = z.infer<typeof ProfileChange>
