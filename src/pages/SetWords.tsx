import { useState } from 'react'
import { PenLine, Play, Volume2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import SaveWord from '../components/SaveWord'
import StrokeCredit from '../components/StrokeCredit'
import WithWords from '../components/WithWords'
import WordRow from '../components/WordRow'
import WritePad from '../components/WritePad'
import { useSpeaker } from '../speech'
import { isMastered } from '../srs'
import { useStore } from '../store'
import { findSet, wordsOf, type Word } from '../vocab'
import ComingSoon from './ComingSoon'

const STEP = 100

/** The words of a set (hsk-1-3) or of a whole level (hsk-1), to read through. */
export default function SetWords() {
  const { key } = useParams()
  const { cards } = useStore()
  const speaker = useSpeaker(() => {})
  const [shown, setShown] = useState(STEP)
  const [writing, setWriting] = useState<Word | null>(null)
  const set = findSet(key)
  if (!set) return <ComingSoon title="Không tìm thấy bộ từ" missing />

  const status = (id: string) => (isMastered(cards[id]) ? <i className="c-done">Đã thuộc</i> : cards[id] ? <i className="c-learning">Đang học</i> : <i>Chưa học</i>)
  return (
    <div className="mid">
      <PageHeader
        back={{ to: `/vocabulary/${set.level.slug}`, label: set.level.name }}
        title={set.topic || set.name} sub={<>{set.topic && <><span>{set.name}</span> <i>•</i> </>}{`${set.words.length} từ`}</>}
      >
        <Link className="btn outline tall" to={`/vocabulary/${set.key}/practice?mode=write`}><PenLine size={14} /> Luyện viết</Link>
        <Link className="btn white tall" to={`/vocabulary/${set.key}/practice`}><Play size={14} /> Luyện tập</Link>
      </PageHeader>
      <WithWords words={set.words}>{() => (
        <>
          <ul className="word-list">
            {wordsOf(set.words.slice(0, shown)).map((w) => (
              <WordRow key={w.id} word={w} speak={speaker.speak}>
                <small>{status(w.id)}</small>
                <SaveWord word={w} />
                <button className="icon-btn" aria-label={`Luyện viết ${w.id}`} onClick={() => setWriting(w)}><PenLine size={15} /></button>
                <small className="word-example"><span lang="zh-CN">{w.example}</span><i translate="no">{w.exampleVi}</i></small>
              </WordRow>
            ))}
          </ul>
          {set.words.length > shown && <div className="row center-row"><button className="btn outline tall" onClick={() => setShown(shown + STEP)}>Xem thêm từ</button></div>}
        </>
      )}</WithWords>
      {writing && (
        <Modal className="write-dialog" label={`Luyện viết ${writing.id}`} onClose={() => setWriting(null)}>
          <div className="card-word">
            <b lang="zh-CN">{writing.id}</b>
            <span>{writing.pinyin}</span>
            <button className="icon-btn" aria-label={`Nghe ${writing.id}`} onClick={() => speaker.speak(writing.id, 0.8)}><Volume2 size={16} /></button>
          </div>
          <p className="muted" translate="no">{writing.vi}</p>
          <WritePad word={writing.id} />
          <StrokeCredit />
        </Modal>
      )}
    </div>
  )
}
