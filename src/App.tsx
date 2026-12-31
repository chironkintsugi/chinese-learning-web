import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Menu } from 'lucide-react'
import { Navigate, Route, Routes, useLocation, useNavigationType, useSearchParams } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Videos from './pages/Videos'
import CategoryPage from './pages/CategoryPage'
import Changelog from './pages/Changelog'
import LessonPage from './pages/LessonPage'
import PracticeLibrary from './pages/PracticeLibrary'
import PracticePage from './pages/PracticePage'
import ComingSoon from './pages/ComingSoon'
import ReadingLibrary from './pages/ReadingLibrary'
import ReadingPage from './pages/ReadingPage'
import Vocabulary from './pages/Vocabulary'
import VocabLevel from './pages/VocabLevel'
import VocabPractice from './pages/VocabPractice'
import LearnedWords from './pages/LearnedWords'
import Speaking from './pages/Speaking'
import Talk from './pages/Talk'
import Games from './pages/Games'
import GamePage from './pages/GamePage'
import SetWords from './pages/SetWords'
import WordLists, { WordListPage } from './pages/WordLists'
import Dictionary from './pages/Dictionary'
import LeaderboardPage from './pages/LeaderboardPage'
import Stats from './pages/Stats'
import Billing from './pages/Billing'
import ProfilePage from './pages/ProfilePage'
import Landing from './pages/Landing'
import SignIn from './pages/SignIn'
import ResetPassword from './pages/ResetPassword'
import { useAccount } from './account'
import { useDeviceSettings } from './device-settings'
import { useLibraryUpdates } from './library'
import { useStore } from './store'
import { lang } from './i18n'
import { appear } from './motion'
import { BRAND } from './data'
import { showTitle } from './page-title'
import { findSet } from './vocab'

const AdminPages = lazy(() => import('./admin/AdminPages'))

/** Writing once had a page of its own; old links lead to where it is now. */
function OldWriting() {
  const [params] = useSearchParams()
  const q = params.get('q')
  const set = findSet(params.get('set'))
  return <Navigate replace to={q ? `/dictionary?q=${encodeURIComponent(q)}` : set ? `/vocabulary/${set.key}/practice?mode=write` : '/vocabulary'} />
}

// Created once, so that opening the sidebar does not render the whole page again
const PAGES = (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/video" element={<Videos />} />
    <Route path="/word-lists" element={<WordLists />} />
    <Route path="/word-lists/:id" element={<WordListPage />} />
    <Route path="/dictionary" element={<Dictionary />} />
    <Route path="/leaderboard" element={<LeaderboardPage />} />
    <Route path="/stats" element={<Stats />} />
    <Route path="/profile" element={<ProfilePage />} />
    {(['dictation', 'shadowing'] as const).flatMap((m) => [
      <Route key={m} path={`/${m}`} element={<PracticeLibrary key={m} mode={m} />} />,
      <Route key={`${m}-id`} path={`/${m}/:id`} element={<PracticePage mode={m} />} />,
    ])}
    <Route path="/speaking" element={<Speaking />} />
    <Route path="/speaking/:id" element={<Talk />} />
    <Route path="/reading" element={<ReadingLibrary />} />
    <Route path="/reading/:id" element={<ReadingPage />} />
    <Route path="/vocabulary" element={<Vocabulary />} />
    <Route path="/vocabulary/learned" element={<LearnedWords />} />
    <Route path="/vocabulary/:slug" element={<VocabLevel />} />
    <Route path="/vocabulary/:key/practice" element={<VocabPractice />} />
    <Route path="/vocabulary/:key/words" element={<SetWords />} />
    <Route path="/writing" element={<OldWriting />} />
    <Route path="/games" element={<Games />} />
    <Route path="/games/:game" element={<GamePage />} />
    <Route path="/topics/:slug" element={<CategoryPage />} />
    <Route path="/lessons/:id" element={<LessonPage />} />
    <Route path="/changelog" element={<Changelog />} />
    <Route path="/community" element={<ComingSoon title="Cộng đồng" />} />
    <Route path="/premium" element={<Billing />} />
    <Route path="/login" element={<SignIn key="login" mode="login" />} />
    <Route path="/register" element={<SignIn key="register" mode="register" />} />
    <Route path="/reset-password" element={<ResetPassword />} />
    <Route path="/feedback" element={<ComingSoon title="Chia sẻ và góp ý" />} />
    <Route path="*" element={<ComingSoon title="Không tìm thấy trang" missing />} />
  </Routes>
)

const ADMIN_PAGES = <Suspense fallback={<i className="skeleton tall" />}><AdminPages /></Suspense>

export default function App() {
  const [{ collapsed }, change] = useDeviceSettings()
  const [drawer, setDrawer] = useState(false)
  const { pathname, search, key } = useLocation()
  const back = useNavigationType() === 'POP'
  const { user, role, confirmed } = useAccount()
  const { sessionEnded } = useStore()
  useLibraryUpdates()
  /** To learners the admin area does not exist: once the server has said that there is no role, its addresses are unknown ones. */
  const admin = /^\/admin(\/|$)/i.test(pathname) && !!(role || !confirmed)
  const content = useRef<HTMLElement>(null)
  const oldLeft = useRef<number | null>(null)
  const visit = useRef({ key, back })
  visit.current = { key, back }
  /** Scroll position by visited page. */
  const spots = useRef(new Map<string, number>())

  const toggleSidebar = () => {
    if (drawer) return setDrawer(false)
    oldLeft.current = content.current!.getBoundingClientRect().left
    change({ collapsed: !collapsed })
  }

  // The page takes its new width at once and then slides over from its old position.
  // Animating the margin or width instead would lay out the whole page on every frame.
  useLayoutEffect(() => {
    const el = content.current
    if (!el || oldLeft.current === null || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.getAnimations().forEach((a) => a.cancel())
    const shift = oldLeft.current - el.getBoundingClientRect().left
    oldLeft.current = null
    el.animate([{ transform: `translateX(${shift}px)` }, { transform: 'none' }], { duration: 250, easing: 'cubic-bezier(.2, 0, 0, 1)' })
  }, [collapsed])

  // Only another page: a search or a filter changes the address too. No movement, which would make a scrollbar flash
  useLayoutEffect(() => appear(content.current, { opacity: 0 }), [pathname])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'vi'
    const note = () => spots.current.set(visit.current.key, window.scrollY)
    window.addEventListener('scroll', note, { passive: true })
    return () => window.removeEventListener('scroll', note)
  }, [])

  useEffect(() => showTitle(pathname), [pathname, admin])

  useEffect(() => {
    setDrawer(false)
    const y = visit.current.back ? spots.current.get(visit.current.key) ?? 0 : 0
    window.scrollTo(0, y)
    if (!y || !content.current) return
    // Libraries draw their cards a moment later, and only then is the page long enough
    const again = new ResizeObserver(() => window.scrollTo(0, y))
    const stop = () => again.disconnect()
    again.observe(content.current)
    const timer = window.setTimeout(stop, 1500)
    const moves = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    moves.forEach((m) => window.addEventListener(m, stop, { passive: true }))
    return () => {
      stop()
      clearTimeout(timer)
      moves.forEach((m) => window.removeEventListener(m, stop))
    }
  }, [pathname])

  // A filter gives the page a new key without scrolling it
  useEffect(() => {
    spots.current.set(key, window.scrollY)
  }, [key])

  useEffect(() => {
    if (!drawer) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawer])

  // The sign-in pages fill the screen, without the sidebar
  if (/^\/(login|register|reset-password)\/?$/i.test(pathname)) return PAGES
  // Everything else needs an account; SignIn leads back to the page that was asked for
  if (!user) return pathname === '/' && !sessionEnded ? <Landing /> : <Navigate to="/login" replace state={{ from: pathname + search }} />
  return (
    <div className={`app ${collapsed ? 'is-collapsed' : ''} ${drawer ? 'is-open' : ''}`}>
      <Sidebar
        collapsed={collapsed && !drawer}
        onToggle={toggleSidebar}
        staff={admin ? role : null}
      />
      {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}
      <div className="main">
        <div className="topbar">
          <button className="icon-btn" aria-label="Mở menu" onClick={() => setDrawer(true)}>
            <Menu size={22} />
          </button>
          <strong>{admin && role ? 'Quản trị' : BRAND}</strong>
        </div>
        <main className="content" ref={content}>
          {admin ? ADMIN_PAGES : PAGES}
        </main>
      </div>
      {!(admin && role) && <BottomNav open={drawer} onMenu={() => setDrawer(true)} />}
    </div>
  )
}
