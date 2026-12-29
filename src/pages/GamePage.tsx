import { useRef, useState } from 'react'
import { CloudAlert, Play, RotateCcw, Trophy } from 'lucide-react'
import { useParams, useSearchParams } from 'react-router-dom'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import SaveWord from '../components/SaveWord'
import SetPicker from '../components/SetPicker'
import { GAMES, type Result } from '../games'
import { useStore } from '../store'
import { useWords } from '../use-words'
import { findSet, wordsOf } from '../vocab'
import ComingSoon from './ComingSoon'

export default function GamePage() {
  const { game: id } = useParams()
  const [params, setParams] = useSearchParams()
  const { best, saveBest, addPractice } = useStore()
  const [run, setRun] = useState(0) // 0: not played yet; one number per round
  const [result, setResult] = useState<(Result & { record: boolean }) | null>(null)
  const startedAt = useRef(0)
  const game = GAMES.find((g) => g.id === id)
  const set = findSet(params.get('set')) ?? findSet('hsk-1')!
  const { ready, failed, retry } = useWords(set.words)
  if (!game) return <ComingSoon title="Không tìm thấy trò chơi" missing />

  const pick = (key: string) => setParams({ set: key }, { replace: true })
  const start = () => {
    startedAt.current = Date.now()
    setResult(null)
    setRun(run + 1)
  }
  const end = (r: Result) => {
    setResult({ ...r, record: r.score > (best[game.id] ?? 0) })
    saveBest(game.id, r.score)
    addPractice('vocab', Math.min(10, (Date.now() - startedAt.current) / 60_000))
  }

  return (
    <div className="arena">
      <PageHeader
        back={{ to: `/games?set=${set.key}`, label: 'Tất cả trò chơi' }} title={game.title}
        sub={<>{run ? set.name : game.text}{run > 0 && set.topic && <> · <span>{set.topic}</span></>}</>}
      />

      {!run ? (
        <>
          <div className="head"><h2>Chọn bộ từ</h2></div>
          <SetPicker set={set} whole onPick={pick} />
          <ol className="steps card-box column">{game.how.map((h) => <li key={h}>{h}</li>)}</ol>
          {best[game.id] > 0 && <p className="muted center"><Trophy size={14} /> Kỷ lục của bạn: {best[game.id]} điểm</p>}
          {failed
            ? <Nothing icon={CloudAlert} alert text="Không tải được từ của cấp này. Hãy kiểm tra mạng rồi thử lại."><button className="btn outline tall" onClick={retry}>Thử lại</button></Nothing>
            : <button className="btn white big start" disabled={!ready} aria-busy={!ready} onClick={start}><Play size={16} /> Bắt đầu</button>}
        </>
      ) : result ? (
        <div className="game-result">
          <span className="tile yellow big"><Trophy size={26} /></span>
          <h2>{result.score} điểm</h2>
          <p className="muted">{result.summary}</p>
          {result.record ? <p className="good">Kỷ lục mới! 🎉</p> : <p className="muted">Kỷ lục: {best[game.id]} điểm</p>}
          {result.missed.length > 0 && (
            <div className="card-box column missed"><b>Các từ cần xem lại</b>
              <ul>{result.missed.map((w) => <li key={w.id}><b lang="zh-CN">{w.id}</b> <span className="muted">{w.pinyin}</span> <span translate="no">{w.vi}</span> <SaveWord word={w} /></li>)}</ul>
            </div>
          )}
          <div className="row center-row">
            <button className="btn outline tall" onClick={() => { setRun(0); setResult(null) }}>Đổi bộ từ</button>
            <button className="btn white tall" onClick={start}><RotateCcw size={14} /> Chơi lại</button>
          </div>
        </div>
      ) : ready && <game.Play key={run} words={wordsOf(set.words)} onEnd={end} />}
    </div>
  )
}
