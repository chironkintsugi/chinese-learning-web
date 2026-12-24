import type { Profile } from '@schinese/shared'
import type { Prisma } from '../generated/prisma/client.js'

/** The columns of a profile, and how they are sent. */
export const PROFILE = { first: true, last: true, avatar: true, profileUpdatedAt: true } satisfies Prisma.UserSelect

export function toProfile({ first, last, avatar, profileUpdatedAt }: Prisma.UserGetPayload<{ select: typeof PROFILE }>): Profile {
  return { first, last, avatar, saved: !!profileUpdatedAt }
}
