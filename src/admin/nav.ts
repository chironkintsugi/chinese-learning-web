import { LayoutDashboard, ScrollText, UsersRound } from 'lucide-react'
import type { Role } from '@schinese/shared'
import type { NAV } from '../data'

/** Menu of the admin area: only what this role can open. */
export const adminNav = (role: Role): typeof NAV => [
  { items: [{ to: '/admin', label: 'Tổng quan', icon: LayoutDashboard }] },
  ...(role === 'admin' ? [{
    title: 'Hệ thống',
    items: [
      { to: '/admin/team', label: 'Đội ngũ', icon: UsersRound },
      { to: '/admin/log', label: 'Nhật ký', icon: ScrollText },
    ],
  }] : []),
]
