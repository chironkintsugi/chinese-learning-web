import { useState } from 'react'
import { ArrowLeft, PenLine, Play } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import SaveWord from '../components/SaveWord'
import WithWords from '../components/WithWords'
import WordRow from '../components/WordRow'
import { useSpeaker } from '../speech'
import { isMastered } from '../srs'
import { useStore } from '../store'
import { findSet, wordsOf } from '../vocab'
import ComingSoon from './ComingSoon'

const STEP = 100

/** The words of a set (hsk-1-3) or of a whole level (hsk-1), to read through. */
export default function SetWords() {
  const { key } = useParams()
  const { cards } = useStore()
  const speaker = useSpeaker(() => {})
  const [shown, setShown] = useState(STEP)
  const set = findSet(key)
  if (!set) return <ComingSoon title="Không tìm thấy bộ từ" missing />

  const status = (id: string) => (isMastered(cards[id]) ? <i className="c-done">Đã thuộc</i> : cards[id] ? <i className="c-learning">Đang học</i> : <i>Chưa học</i>)
  return (
    <div className="mid">
      <Link className="back" to={`/vocabulary/${set.level.slug}`}><ArrowLeft size={14} /> {set.level.name}</Link>
      <header className="level-head">
        <div className="grow">
          <h1>{set.topic || set.name}</h1>
          <p>{set.topic && <><span>{set.name}</span> <i>•</i> </>}{`${set.words.length} từ`}</p>
        </div>
        <Link className="btn white tall" to={`/vocabulary/${set.key}/practice`}><Play size={14} /> Luyện tập</Link>
      </header>
      <WithWords words={set.words}>{() => (
        <>
          <ul className="word-list">
            {wordsOf(set.words.slice(0, shown)).map((w) => (
              <WordRow key={w.id} word={w} speak={speaker.speak}>
                <small>{status(w.id)}</small>
                <SaveWord word={w} />
                <Link className="icon-btn" to={`/writing?q=${encodeURIComponent(w.id)}`} aria-label={`Luyện viết ${w.id}`}><PenLine size={15} /></Link>
                <small className="word-example"><span lang="zh-CN">{w.example}</span><i translate="no">{w.exampleVi}</i></small>
              </WordRow>
            ))}
          </ul>
          {set.words.length > shown && <div className="row center-row"><button className="btn outline tall" onClick={() => setShown(shown + STEP)}>Xem thêm từ</button></div>}
        </>
      )}</WithWords>
    </div>
  )
}
