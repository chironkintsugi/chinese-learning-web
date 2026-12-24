import { useState } from 'react'
import { BookOpen, Brain, Clock, Flame, MessageSquarePlus, Target, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import AddVideoDialog from '../components/AddVideoDialog'
import HomeLibrary from '../components/HomeLibrary'
import Leaderboard from '../components/Leaderboard'
import PracticeChart from '../components/PracticeChart'
import WeekCheckin from '../components/WeekCheckin'
import { formatMinutes, useStore, XP_PER_LEVEL } from '../store'

export default function Home() {
  const { name, streak, totalMinutes, savedIds, xp } = useStore()
  const [adding, setAdding] = useState(false)
  const level = Math.floor(xp / XP_PER_LEVEL) + 1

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

      <section className="stats" aria-label="Tổng quan của bạn">
        <div className="stat">
          <span className="tile orange"><Flame size={20} /></span>
          <div><p><b>{streak}</b> ngày</p><small>Chuỗi hiện tại</small></div>
        </div>
        <div className="stat">
          <span className="tile blue"><Clock size={20} /></span>
          <div><p><b>{formatMinutes(totalMinutes)}</b></p><small>Thời gian luyện tập</small></div>
        </div>
        <div className="stat">
          <span className="tile green"><BookOpen size={20} /></span>
          <div><p><b>{savedIds.size}</b></p><small>Từ đã lưu</small></div>
        </div>
        <div className="stat">
          <span className="tile gray"><Target size={20} /></span>
          <div className="grow">
            <p><b>{xp}</b> XP</p>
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

      <HomeLibrary />

      {adding && <AddVideoDialog onClose={() => setAdding(false)} />}
    </>
  )
}
