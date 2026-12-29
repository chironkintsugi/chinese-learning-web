import { useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import WithWords from '../components/WithWords'
import WordRow from '../components/WordRow'
import { useSpeaker } from '../speech'
import { isDue, isMastered } from '../srs'
import { locale } from '../i18n'
import { useStore } from '../store'
import { allWords, learnedIds } from '../vocab'

const STEP = 100

export default function LearnedWords() {
  const { cards, lists } = useStore()
  const speaker = useSpeaker(() => {})
  const [shown, setShown] = useState(STEP)
  const words = learnedIds(cards, lists).sort((a, b) => cards[a].due - cards[b].due).map((id) => ({ id }))
  const visible = () => {
    const all = allWords(lists)
    return words.slice(0, shown).map((w) => all.get(w.id)!)
  }
  const when = (due: number) => (isDue({ due, days: 0, ease: 0 }) ? 'Hôm nay' : new Date(due).toLocaleDateString(locale))

  return (
    <div className="mid">
      <PageHeader back={{ to: '/vocabulary', label: 'Quay lại danh sách' }} title="Từ đã học" sub={<>{words.length} từ, xếp theo lịch ôn gần nhất</>} />
      {words.length ? (
        <WithWords words={words}>{() => <><ul className="word-list">
          {visible().map((w) => (
            <WordRow key={w.id} word={w} speak={speaker.speak}>
              <small>{isMastered(cards[w.id]) ? <i className="c-done">Đã thuộc</i> : <i className="c-learning">Đang học</i>} · Ôn: {when(cards[w.id].due)}</small>
            </WordRow>
          ))}
        </ul>
        {words.length > shown && <div className="row center-row"><button className="btn outline tall" onClick={() => setShown(shown + STEP)}>Xem thêm từ</button></div>}</>}</WithWords>
      ) : (
        <Nothing icon={GraduationCap} text="Bạn chưa học từ nào."><Link className="btn outline tall" to="/vocabulary/hsk-1">Học HSK1</Link></Nothing>
      )}
    </div>
  )
}
