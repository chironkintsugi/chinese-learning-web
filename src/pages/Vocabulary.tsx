import { useState } from 'react'
import { BookOpen, CircleHelp, Clock, GraduationCap, Info, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import FeedbackLink from '../components/FeedbackLink'
import Modal from '../components/Modal'
import { isDue, isMastered, MASTERED_DAYS, progressOf } from '../srs'
import { useStore } from '../store'
import { allWords, LEVELS } from '../vocab'

export default function Vocabulary() {
  const { cards, lists } = useStore()
  const [guide, setGuide] = useState(false)
  const mine = [...allWords(lists).keys()].flatMap((id) => cards[id] ?? [])
  const due = mine.filter((c) => isDue(c)).length

  return (
    <>
      <header className="hero vocab-hero">
        <div>
          <h1>Luyện từ vựng <span className="beta">Beta</span></h1>
          <p>Chinh phục từ vựng với phương pháp lặp lại ngắt quãng</p>
        </div>
        <div className="row hero-actions">
          <FeedbackLink />
          <button className="btn outline" onClick={() => setGuide(true)}><CircleHelp size={16} /> Hướng dẫn: Hệ thống lặp lại ngắt quãng</button>
        </div>
      </header>

      <section className={`due-banner ${due ? 'has-due' : ''}`}>
        <Clock size={24} />
        <div className="grow">
          <strong>{due ? `Bạn có ${due} từ cần ôn` : mine.length ? 'Bạn đã ôn hết rồi!' : 'Chưa có từ nào cần ôn'}</strong>
          <p>{due ? 'Ôn đúng lúc sắp quên sẽ nhớ lâu hơn' : mine.length ? 'Không có từ nào cần ôn hôm nay' : 'Chọn một bộ từ bên dưới để bắt đầu học'}</p>
        </div>
        {due > 0 && <Link className="btn white" to="/vocabulary/review/practice">Ôn ngay</Link>}
      </section>

      <section className="vocab-stats" aria-label="Tiến độ từ vựng">
        <div className="card-box">
          <span className="tile gray"><GraduationCap size={20} /></span>
          <div className="grow"><b>{mine.length}</b><small>Từ đã học</small></div>
          <Link className="btn white" to="/vocabulary/learned">Xem tất cả</Link>
        </div>
        <div className="card-box">
          <span className="tile orange"><Clock size={20} /></span>
          <div><b>{due}</b><small>Cần ôn hôm nay</small></div>
        </div>
        <div className="card-box">
          <span className="tile green"><Trophy size={20} /></span>
          <div><b>{mine.filter(isMastered).length}</b><small>Đã thuộc</small></div>
        </div>
      </section>

      <p className="notice"><Info size={14} /> Các bộ từ theo chuẩn HSK 3.0, dùng trong kỳ thi chính thức từ tháng 12/2026. Nếu bạn học theo sách HSK cũ, một số từ sẽ nằm ở cấp khác.</p>

      <section className="levels" aria-label="Bộ từ theo cấp độ">
        {LEVELS.map((l) => {
          const ready = l.words.length > 0
          const total = ready ? l.words.length : l.planned
          const p = progressOf(l.words, cards)
          const body = (
            <>
              <div className="level-top">
                <span className="tile gray"><BookOpen size={20} /></span>
                <div><h2>{l.name}</h2><small>Từ vựng {l.name} kèm nghĩa tiếng Việt</small></div>
                {!ready && <span className="chip">Sắp có</span>}
              </div>
              <small>{ready && <>{l.parts.length} bộ từ <i>•</i> </>}{total} từ</small>
              <div className="level-progress"><span>{p.percent}% đã thuộc</span><b>{p.mastered}/{total}</b></div>
              <progress max={total} value={p.mastered} aria-label={`Đã thuộc ${l.name}`} />
            </>
          )
          return ready
            ? <Link key={l.level} className="level-card" to={`/vocabulary/${l.slug}`}>{body}</Link>
            : <div key={l.level} className="level-card soon">{body}</div>
        })}
      </section>

      {guide && (
        <Modal label="Hệ thống lặp lại ngắt quãng" onClose={() => setGuide(false)}>
          <h2>Hệ thống lặp lại ngắt quãng</h2>
          <p className="muted">Mỗi từ có lịch ôn riêng: nhớ tốt thì lâu mới gặp lại, hay quên thì gặp lại sớm. Sau khi xem đáp án, bạn tự chấm:</p>
          <ul className="guide">
            <li><b className="r-again">Lại</b> Chưa nhớ. Từ quay lại ngay trong buổi học.</li>
            <li><b className="r-hard">Khó</b> Nhớ ra nhưng chật vật. Khoảng cách ôn chỉ tăng nhẹ.</li>
            <li><b className="r-ok">Tốt</b> Nhớ được. Lần đầu gặp lại sau 1 ngày, các lần sau giãn dần.</li>
            <li><b className="r-easy">Dễ</b> Nhớ ngay. Lần đầu gặp lại sau 4 ngày.</li>
          </ul>
          <p className="muted">Khi khoảng cách ôn đạt {MASTERED_DAYS} ngày, từ được tính là <b className="good">đã thuộc</b>.</p>
          <div className="row end"><button className="btn white" onClick={() => setGuide(false)}>Đã hiểu</button></div>
        </Modal>
      )}
    </>
  )
}
