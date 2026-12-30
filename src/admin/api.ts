import { useCallback } from 'react'
import type { AddMember, ChangeMember, Confirm, LogPage, Member, Team } from '@schinese/shared'
import { useAccount } from '../account'
import { ApiFailure, call } from '../api'

export const postPasswordAgain = (body: Confirm) => call<void>('POST', '/admin/confirm', body)
export const getTeam = () => call<Team>('GET', '/admin/team')
export const postMember = (body: AddMember) => call<Member>('POST', '/admin/team', body)
export const patchMember = (id: string, body: ChangeMember) => call<void>('PATCH', `/admin/team/${id}`, body)
export const deleteMember = (id: string) => call<void>('DELETE', `/admin/team/${id}`)
export const getLog = (cursor?: number) => call<LogPage>('GET', `/admin/log${cursor ? `?cursor=${cursor}` : ''}`)

export const hasCode = (e: unknown, ...codes: string[]) => e instanceof ApiFailure && codes.includes(e.code)

/**
 * Every request of the admin area goes through this. When the server answers as if the area did not exist, the role is
 * gone; asking who is signed in tells the app, which then closes the area.
 */
export function useAsk() {
  const { refresh } = useAccount()
  return useCallback(async <T>(request: Promise<T>) => {
    try {
      return await request
    } catch (e) {
      if (hasCode(e, 'not_found', 'unauthorized')) await refresh().catch(() => {})
      throw e
    }
  }, [refresh])
}
