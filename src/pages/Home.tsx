import { useState } from 'react'
import { BookOpen, Clock, CloudAlert, Flame, Target, Video } from 'lucide-react'
import AddVideoDialog from '../components/AddVideoDialog'
import FirstSteps from '../components/FirstSteps'
import HomeLibrary from '../components/HomeLibrary'
import Later, { LessonsLater } from '../components/Later'
import Leaderboard from '../components/Leaderboard'
import NextStep from '../components/NextStep'
import PracticeChart from '../components/PracticeChart'
import WeekCheckin from '../components/WeekCheckin'
import { formatMinutes, useStore, XP_PER_LEVEL } from '../store'

export default function Home() {
  const { name, checkins, streak, totalMinutes, savedIds, xp, unknown, cards, dictation, shadowing, talks } = useStore()
  const [adding, setAdding] = useState(false)
  const level = Math.floor(xp / XP_PER_LEVEL) + 1

  // On a new device the numbers are still on their way; zeros would look like lost progress
  const empty = !totalMinutes && !savedIds.size && [cards, dictation, shadowing, talks].every((x) => !Object.keys(x).length)
  const loading = empty && unknown === 'loading'
  const newcomer = empty && unknown === null
  const number = (n: number | string) => (loading ? <i className="skeleton number" /> : n)

  return (
    <>
      <header className="hero">
        <div>
          <h1>{empty && !checkins.length ? 'Chào mừng,' : 'Chào mừng trở lại,'} <span translate="no">{name}</span>! <span aria-hidden="true">👋</span></h1>
          <p>Cố gắng lên nhé bạn ơi — mình tin bạn sẽ ngày càng tiến bộ!</p>
        </div>
        <div className="row hero-actions">
          <button className="btn pill outline" onClick={() => setAdding(true)}><Video size={16} /> Thêm Video</button>
        </div>
      </header>

      {empty && unknown === 'failed' && <p className="notice" role="status"><CloudAlert size={14} /> <span>Chưa tải được tiến độ từ tài khoản. App sẽ tự thử lại; bạn cứ học tiếp.</span></p>}
      <div className="columns">
        <NextStep loading={loading} />
        <WeekCheckin />
      </div>

      {!newcomer && <section className="stats" aria-label="Tổng quan của bạn" aria-busy={loading}>
        <div className="stat">
          <span className="tile orange"><Flame size={20} /></span>
          <div><p><b>{number(streak)}</b> ngày</p><small>Chuỗi hiện tại</small></div>
        </div>
        <div className="stat">
          <span className="tile blue"><Clock size={20} /></span>
          <div><p><b>{number(formatMinutes(totalMinutes))}</b></p><small>Thời gian luyện tập</small></div>
        </div>
        <div className="stat">
          <span className="tile green"><BookOpen size={20} /></span>
          <div><p><b>{number(savedIds.size)}</b></p><small>Từ đã lưu</small></div>
        </div>
        <div className="stat">
          <span className="tile gray"><Target size={20} /></span>
          <div className="grow">
            <p><b>{number(xp)}</b> XP</p>
            <small>{`Cấp ${level}`}</small>
            <progress max={XP_PER_LEVEL} value={xp % XP_PER_LEVEL} aria-label="Tiến độ lên cấp" />
          </div>
        </div>
      </section>}

      <div className="columns">
        {newcomer ? <FirstSteps /> : <PracticeChart />}
        <Leaderboard />
      </div>

      <Later instead={<LessonsLater />}><HomeLibrary /></Later>

      {adding && <AddVideoDialog onClose={() => setAdding(false)} />}
    </>
  )
}
