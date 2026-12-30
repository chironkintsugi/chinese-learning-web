import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, ChevronRight, CircleUserRound, CreditCard, Crown, Languages, LogOut, Moon, ShieldCheck, Sun, UserRound } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useAccount } from '../account'
import { lang, setLang } from '../i18n'
import { useStore } from '../store'
import { currentTheme, setTheme, THEMES } from '../theme'
import MyAvatar from './MyAvatar'
import SignOutDialog from './SignOutDialog'

const LANGS = [{ id: 'vi', code: 'VN', label: 'Tiếng Việt' }, { id: 'zh', code: 'CN', label: 'Tiếng Trung' }] as const

export default function UserMenu() {
  const { ownName, isPremium } = useStore()
  const { user, role } = useAccount()
  const shown = ownName || user?.email || ''
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState<'theme' | 'lang' | null>(null)
  const [leaving, setLeaving] = useState(false)
  const [theme, pickTheme] = useState(currentTheme)
  const box = useRef<HTMLDivElement>(null)
  const pending = useRef(0)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) {
      clearTimeout(pending.current)
      return setSub(null)
    }
    const down = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('pointerdown', down)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('keydown', key)
    }
  }, [open])

  // Mouse: hover to open; touch and keyboard: press to toggle
  const parent = (id: 'theme' | 'lang') => ({
    'aria-expanded': sub === id,
    onClick: (e: React.MouseEvent) => {
      clearTimeout(pending.current)
      setSub(sub === id && (e.nativeEvent as PointerEvent).pointerType !== 'mouse' ? null : id)
    },
  })
  // With a submenu open, wait a beat before switching: a diagonal move to the submenu often crosses the neighboring item
  const hover = (id: 'theme' | 'lang' | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(pending.current)
    if (!sub) setSub(id)
    else if (sub !== id) pending.current = window.setTimeout(() => setSub(id), 180)
  }

  return (
    <div className="user" ref={box}>
      <button className="user-button" aria-expanded={open} aria-label={`Tài khoản: ${shown}`} onClick={() => setOpen(!open)}>
        <MyAvatar size={36} />
        <span className="user-text label">
          <span translate="no">{shown}</span>
          <small>{isPremium ? <Crown size={12} /> : <CircleUserRound size={12} />} {isPremium ? 'Premium' : 'Miễn phí'}</small>
        </span>
        <ChevronDown size={14} className="label chevron" />
      </button>
      {open && (
        <div className="user-menu">
          {user && <><p className="user-email clip" title={user.email} translate="no">{user.email}</p><hr /></>}
          <Link to="/premium" onPointerEnter={hover(null)}><CreditCard size={16} /> Quản lý nâng cấp</Link>
          <Link to="/profile" onPointerEnter={hover(null)}><UserRound size={16} /> Hồ sơ</Link>
          {role && <Link to="/admin" onPointerEnter={hover(null)}><ShieldCheck size={16} /> Trang quản trị</Link>}
          <hr />
          <div className="sub-wrap" onPointerEnter={hover('theme')}>
            <button {...parent('theme')}>{theme.endsWith('light') ? <Sun size={16} /> : <Moon size={16} />} Giao diện <ChevronRight size={14} /></button>
            {sub === 'theme' && (
              <div className="submenu" role="group" aria-label="Giao diện">
                {THEMES.map((t) => {
                  const Icon = t.id.endsWith('light') ? Sun : Moon
                  return <button key={t.id} aria-pressed={theme === t.id} onClick={() => { setTheme(t.id); pickTheme(t.id) }}><i className="pick" /><Icon size={16} color={t.color || 'currentColor'} /> {t.label}</button>
                })}
              </div>
            )}
          </div>
          <div className="sub-wrap" onPointerEnter={hover('lang')}>
            <button {...parent('lang')}><Languages size={16} /> Ngôn ngữ <ChevronRight size={14} /></button>
            {sub === 'lang' && (
              <div className="submenu" role="group" aria-label="Ngôn ngữ">
                {LANGS.map((l) => <button key={l.id} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}><i className="pick" /><b>{l.code}</b> {l.label}</button>)}
              </div>
            )}
          </div>
          <hr />
          <button className="danger" onPointerEnter={hover(null)} onClick={() => { setOpen(false); setLeaving(true) }}><LogOut size={16} /> Đăng xuất</button>
        </div>
      )}
      {/* Outside the sidebar, which hides what it holds when it closes on a phone */}
      {leaving && createPortal(<SignOutDialog onClose={() => setLeaving(false)} />, document.body)}
    </div>
  )
}
