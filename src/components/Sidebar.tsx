import { ArrowLeft, ArrowRight, Crown, PanelLeft } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import type { Role } from '@schinese/shared'
import { adminNav } from '../admin/nav'
import { BRAND, NAV } from '../data'
import { useStore } from '../store'
import UserMenu from './UserMenu'

export function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M24 8C20.5 3.5 9 4 8.5 10.500S23.5 15 23.5 22 11 28 7.5 23.5"
        fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round"
      />
      <circle cx="27" cy="13.5" r="2" fill="currentColor" />
      <circle cx="5" cy="18" r="2" fill="currentColor" />
    </svg>
  )
}

type Props = {
  collapsed: boolean
  onToggle: () => void
  /** In the admin area: the role, which decides about the menu. */
  staff?: Role | null
}

export default function Sidebar({ collapsed, onToggle, staff }: Props) {
  const { savedIds, isPremium } = useStore()
  const plan = isPremium ? 'Premium đang bật' : 'Nâng cấp Premium'
  return (
    <aside className="sidebar">
      <div className="brand">
        <Link to="/" className="brand-link" aria-label={`${BRAND} – Trang chủ`}>
          <Logo />
          <span className="label">{BRAND}</span>
        </Link>
        <button
          className="icon-btn side-toggle"
          onClick={onToggle}
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Mở thanh bên' : 'Đóng thanh bên'}
        >
          {/* Collapsed: the logo is the button and fades into the panel icon on hover, see styles.css */}
          {collapsed && <Logo />}
          <PanelLeft className="side-icon" size={24} />
        </button>
      </div>

      <nav className="nav" aria-label="Điều hướng chính">
        {(staff ? adminNav(staff) : NAV).map((group) => (
          <div key={group.items[0].to}>
            {group.title && <div className="nav-title"><span className="label">{group.title}</span></div>}
            {group.items.map(({ to, label, icon: Icon, badge }) => (
              <NavLink key={to} to={to} end={to === '/' || to === '/admin'} className="nav-item" title={collapsed ? label : undefined}>
                <Icon size={16} />
                <span className="label">{label}</span>
                {badge === 'words' && <span className="badge label">{savedIds.size}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="side-foot">
        {staff ? (
          <Link to="/" className="btn outline premium" title="Về trang học">
            <ArrowLeft size={14} />
            <span className="label">Về trang học</span>
          </Link>
        ) : (
          <Link to="/premium" className="btn outline premium" title={plan}>
            <Crown size={14} />
            <span className="label">{plan}</span>
            {!isPremium && <ArrowRight size={14} className="label" />}
          </Link>
        )}
        <UserMenu />
      </div>
    </aside>
  )
}
