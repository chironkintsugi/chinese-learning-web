import { ArrowRight, BookOpen, Circle, MessageSquarePlus, MessagesSquare, Rocket, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { UPDATES } from '../data'
import { CATEGORIES, NEW_LESSONS } from '../lessons'
import { hskLabel, SCENARIOS } from '../scenarios'
import { progressOf } from '../srs'
import { useStore } from '../store'
import { LEVELS } from '../vocab'
import Carousel from './Carousel'
import Cover from './Cover'
import LessonCard from './LessonCard'
import Updates from './Updates'

export default function HomeLibrary() {
  const { cards, talks } = useStore()
  return (
    <>
      <div className="duo">
        <section>
          <div className="head">
            <h2>Luyện từ vựng</h2>
            <Link to="/vocabulary">Xem thêm <ArrowRight size={14} /></Link>
          </div>
          <Carousel label="Bộ từ vựng" perView={3}>
            {LEVELS.map((l) => {
              const total = l.words.length || l.planned
              const { mastered, percent } = progressOf(l.words, cards)
              return (
                <Link key={l.slug} to={l.words.length ? `/vocabulary/${l.slug}` : '/vocabulary'} className="mini">
                  <div className="vocab-cover"><span><BookOpen size={20} /></span></div>
                  <div className="mini-body">
                    <h3>{l.name}</h3>
                    <span className="chip">{l.words.length ? 'Miễn phí' : 'Sắp có'}</span>
                    <small>{l.parts.length ? `${l.parts.length} bộ · ${total} từ` : `${total} từ`}</small>
                    <div className="progress-text"><span>{percent}%</span><b>{mastered}/{total}</b></div>
                    <progress max={total} value={mastered} aria-label={`Tiến độ ${l.name}`} />
                  </div>
                </Link>
              )
            })}
          </Carousel>
        </section>

        <section>
          <div className="head">
            <h2>Luyện nói ✨</h2>
            <Link to="/speaking">Xem thêm <ArrowRight size={14} /></Link>
          </div>
          <Carousel label="Chủ đề luyện nói" perView={3}>
            {SCENARIOS.slice(0, 9).map((t) => (
              <Link key={t.id} to={`/speaking/${t.id}`} className="mini">
                <Cover hue={t.hue} emoji={t.emoji} />
                <div className="mini-body">
                  <h3>{t.title}</h3>
                  <span className="chip level">{hskLabel(t.hsk)}</span>
                  <span className="chip"><Circle size={11} /> {talks.some((x) => x.scenarioId === t.id) ? 'Đã luyện' : 'Chưa bắt đầu'}</span>
                  <small className="partner"><UserRound size={11} /> <span>{t.partner} · {t.role}</span></small>
                </div>
              </Link>
            ))}
          </Carousel>
        </section>
      </div>

      <section className="block">
        <div className="head"><h2>Bài học mới</h2></div>
        <Carousel label="Bài học mới" perView={5}>
          {NEW_LESSONS.map((l) => <LessonCard key={l.id} lesson={l} compact />)}
        </Carousel>
      </section>

      {CATEGORIES.map((c) => (
        <section className="block" key={c.slug}>
          <div className="head">
            <h2>{c.title}{c.hanzi && <> - <span lang="zh-CN">{c.hanzi}</span></>}</h2>
            <span className="count">{c.lessons.length}</span>
            <Link to={`/topics/${c.slug}`} aria-label={`Xem thêm ${c.title}`}>Xem thêm</Link>
          </div>
          <div className="lessons">{c.lessons.slice(0, 5).map((l) => <LessonCard key={l.id} lesson={l} />)}</div>
        </section>
      ))}

      <section className="block">
        <div className="head">
          <Rocket size={18} />
          <h2>Cập nhật mới nhất</h2>
          <span className="count">Có gì mới</span>
          <Link to="/changelog" className="quiet">Xem toàn bộ nhật ký <ArrowRight size={14} /></Link>
        </div>
        <Updates items={UPDATES.slice(0, 3)} />
      </section>

      <footer className="footer">
        <Link to="/community"><MessagesSquare size={16} /> Tham gia cộng đồng</Link>
        <Link to="/feedback"><MessageSquarePlus size={16} /> Chia sẻ và góp ý</Link>
        <p>Made with ❤️</p>
        <small>{new Date().getFullYear()} © Copyright. All rights reserved</small>
      </footer>
    </>
  )
}
