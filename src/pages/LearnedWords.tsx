import { ArrowLeft, Volume2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSpeaker } from '../speech'
import { isDue, isMastered } from '../srs'
import { locale } from '../i18n'
import { useStore } from '../store'
import { allWords } from '../vocab'

export default function LearnedWords() {
  const { cards, lists } = useStore()
  const speaker = useSpeaker(() => {})
  const words = [...allWords(lists).values()].filter((w) => cards[w.id]).sort((a, b) => cards[a.id].due - cards[b.id].due)
  const when = (due: number) => (isDue({ due, days: 0, ease: 0 }) ? 'Hôm nay' : new Date(due).toLocaleDateString(locale))

  return (
    <div className="mid">
      <Link className="back" to="/vocabulary"><ArrowLeft size={14} /> Quay lại danh sách</Link>
      <header className="hero"><div><h1>Từ đã học</h1><p>{words.length} từ, xếp theo lịch ôn gần nhất</p></div></header>
      {words.length ? (
        <ul className="word-list">
          {words.map((w) => (
            <li key={w.id}>
              <button className="icon-btn" aria-label={`Nghe ${w.id}`} onClick={() => speaker.speak(w.id, 0.8)}><Volume2 size={16} /></button>
              <b lang="zh-CN">{w.id}</b><span className="muted">{w.pinyin}</span><span className="grow" translate="no">{w.vi}</span>
              <small>{isMastered(cards[w.id]) ? <i className="c-done">Đã thuộc</i> : <i className="c-learning">Đang học</i>} · Ôn: {when(cards[w.id].due)}</small>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty"><p>Bạn chưa học từ nào.</p><Link className="btn outline" to="/vocabulary/hsk-1">Học HSK1</Link></div>
      )}
    </div>
  )
}
