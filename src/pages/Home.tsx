import { useState } from 'react'
import { BookOpen, Brain, Clock, CloudAlert, Flame, MessageSquarePlus, Target, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import AddVideoDialog from '../components/AddVideoDialog'
import HomeLibrary from '../components/HomeLibrary'
import Later, { LessonsLater } from '../components/Later'
import Leaderboard from '../components/Leaderboard'
import PracticeChart from '../components/PracticeChart'
import WeekCheckin from '../components/WeekCheckin'
import { formatMinutes, useStore, XP_PER_LEVEL } from '../store'

export default function Home() {
  const { name, streak, totalMinutes, savedIds, xp, unknown } = useStore()
  const [adding, setAdding] = useState(false)
  const level = Math.floor(xp / XP_PER_LEVEL) + 1

  // On a new device the numbers are still on their way; zeros would look like lost progress
  const empty = !xp && !savedIds.size
  const loading = empty && unknown === 'loading'
  const number = (n: number | string) => (loading ? <i className="skeleton number" /> : n)

  return (
    <>
      <header className="hero">
        <div>
          <h1>Chào mừng trở lại, <span translate="no">{name}</span>! <span aria-hidden="true">👋</span></h1>
          <p>Cố gắng lên nhé bạn ơi — mình tin bạn sẽ ngày càng tiến bộ!</p>
        </div>
        <div className="row hero-actions">
          <button className="btn pill green" onClick={() => setAdding(true)}><Video size={16} /> Thêm Video</button>
          <Link className="btn pill white" to="/feedback"><MessageSquarePlus size={16} /> Chia sẻ và góp ý cho App</Link>
        </div>
      </header>

      {empty && unknown === 'failed' && <p className="notice" role="status"><CloudAlert size={14} /> <span>Chưa tải được tiến độ từ tài khoản. App sẽ tự thử lại; bạn cứ học tiếp.</span></p>}
      <section className="stats" aria-label="Tổng quan của bạn" aria-busy={loading}>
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
            <small>Lv.{level}{level === 1 && ' · Newcomer'}</small>
            <progress max={XP_PER_LEVEL} value={xp % XP_PER_LEVEL} aria-label="Tiến độ lên cấp" />
          </div>
        </div>
      </section>

      <div className="columns">
        <div className="col">
          <PracticeChart />
          <section className="cta">
            <span className="tile green"><Brain size={18} /></span>
            <div className="grow">
              <strong>Vào học từ mới bạn ơi!</strong>
              <p>Khám phá bộ từ và mở rộng vốn từ vựng</p>
            </div>
            <Link className="btn outline" to="/vocabulary">Học từ mới</Link>
          </section>
        </div>
        <div className="col">
          <WeekCheckin />
          <Leaderboard />
        </div>
      </div>

      <Later instead={<LessonsLater />}><HomeLibrary /></Later>

      {adding && <AddVideoDialog onClose={() => setAdding(false)} />}
    </>
  )
}
