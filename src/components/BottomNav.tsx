import { BookA, BookOpen, Headphones, House, Menu } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

const ITEMS = [
  { to: '/', label: 'Trang chủ', icon: House },
  { to: '/dictation', label: 'Dictation', icon: Headphones },
  { to: '/vocabulary', label: 'Từ vựng', icon: BookOpen },
  { to: '/dictionary', label: 'Từ điển', icon: BookA },
]
/** Screens for practicing, talking and playing need the whole height. */
const FULL = /^\/((dictation|shadowing|speaking|games)\/[^/]+|vocabulary\/[^/]+\/practice)\/?$/i

/** The main places within reach of the thumb; shown below 900px, see phone.css. */
export default function BottomNav({ open, onMenu }: { open: boolean; onMenu: () => void }) {
  const { pathname } = useLocation()
  if (FULL.test(pathname)) return null
  return (
    <nav className="bottom-nav" aria-label="Điều hướng nhanh">
      {ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} end={to === '/'}><Icon size={20} /><span>{label}</span></NavLink>
      ))}
      <button aria-expanded={open} onClick={onMenu}><Menu size={20} /><span>Menu</span></button>
    </nav>
  )
}
