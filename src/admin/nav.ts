import { FilePen, FileUp, Headphones, LayoutDashboard, ScrollText, SlidersHorizontal, Tags, UsersRound } from 'lucide-react'
import type { Role } from '@schinese/shared'
import type { NAV } from '../data'

/** Menu of the admin area: only what this role can open. */
export const adminNav = (role: Role): typeof NAV => [
  { items: [{ to: '/admin', label: 'Tổng quan', icon: LayoutDashboard }] },
  { title: 'Bài nghe', items: [{ to: '/admin/lessons', label: 'Danh sách bài nghe', icon: Headphones }] },
  {
    title: 'Bài đọc',
    items: [
      { to: '/admin/articles', label: 'Danh sách bài', icon: FilePen },
      { to: '/admin/import', label: 'Tải nhiều bài', icon: FileUp },
      { to: '/admin/topics', label: 'Chủ đề', icon: Tags },
      { to: '/admin/classifier', label: 'Bộ phân loại', icon: SlidersHorizontal },
    ],
  },
  ...(role === 'admin' ? [{
    title: 'Hệ thống',
    items: [
      { to: '/admin/team', label: 'Đội ngũ', icon: UsersRound },
      { to: '/admin/log', label: 'Nhật ký', icon: ScrollText },
    ],
  }] : []),
]
