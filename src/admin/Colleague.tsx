import type { Colleague } from '@schinese/shared'
import { useAccount } from '../account'
import { locale } from '../i18n'

export const When = ({ at }: { at: string | number }) => (
  <time dateTime={new Date(at).toISOString()} translate="no">{new Date(at).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short' })}</time>
)
export function ColleagueName({ who }: { who: Colleague | null }) {
  const { user } = useAccount()
  if (!who) return <i>(tài khoản đã xóa)</i>
  if (who.id === user?.id) return <span>Bạn</span>
  const name = `${who.first} ${who.last}`.trim()
  return name ? <span translate="no">{name}</span> : <span>Người chưa đặt tên</span>
}
