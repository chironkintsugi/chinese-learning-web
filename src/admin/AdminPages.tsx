import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useAccount } from '../account'
import { showTitle } from '../page-title'
import ComingSoon from '../pages/ComingSoon'
import { useStore } from '../store'
import ArticlePage from './ArticlePage'
import Articles from './Articles'
import ClassifierPage from './ClassifierPage'
import LessonEditor from './LessonEditor'
import Lessons from './Lessons'
import LessonTrial from './LessonTrial'
import LoadFailed from './LoadFailed'
import Log from './Log'
import Overview from './Overview'
import Team from './Team'
import TopicPage from './TopicPage'
import Topics from './Topics'
import Upload from './Upload'
import './admin.css'

const missing = <ComingSoon title="Không tìm thấy trang" missing />

/** The admin area, which a browser loads only when somebody goes there. Hiding pages here is only tidiness: the server decides. */
export default function AdminPages() {
  const { role, confirmed } = useAccount()
  const { syncing, trySync } = useStore()
  const { pathname } = useLocation()
  // When App looked for the heading, this part was still on its way
  useEffect(() => { if (confirmed) showTitle(pathname) }, [confirmed, pathname])

  // The role that this browser remembers may be outdated, so nothing is asked before the server has confirmed it
  if (!confirmed) return syncing.status === 'failed' ? <LoadFailed again={async () => trySync()} /> : <i className="skeleton tall" />
  const onlyAdmin = (page: React.ReactNode) => (role === 'admin' ? page : missing)
  return (
    <Routes>
      <Route path="/admin" element={<Overview />} />
      <Route path="/admin/lessons" element={<Lessons />} />
      <Route path="/admin/lessons/:id" element={<LessonEditor />} />
      <Route path="/admin/lessons/:id/try" element={<LessonTrial />} />
      <Route path="/admin/articles" element={<Articles />} />
      <Route path="/admin/articles/:id" element={<ArticlePage />} />
      <Route path="/admin/import" element={<Upload />} />
      <Route path="/admin/topics" element={<Topics />} />
      <Route path="/admin/topics/:slug" element={<TopicPage />} />
      <Route path="/admin/classifier" element={<ClassifierPage />} />
      <Route path="/admin/team" element={onlyAdmin(<Team />)} />
      <Route path="/admin/log" element={onlyAdmin(<Log />)} />
      <Route path="*" element={missing} />
    </Routes>
  )
}
