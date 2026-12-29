import { useState } from 'react'
import { CircleHelp, Gamepad2, Info, Play, Sparkles, Trophy } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { GAMES, type Game } from '../games'
import Art from '../games/Art'
import { useStore } from '../store'
import { findSet } from '../vocab'

export default function Games() {
  const { best } = useStore()
  const [params] = useSearchParams()
  const [help, setHelp] = useState<Game | null>(null)
  const set = findSet(params.get('set'))
  const link = (g: Game) => `/games/${g.id}${set ? `?set=${set.key}` : ''}`

  return (
    <div className="games">
      <PageHeader icon={Gamepad2} title="Trò chơi" sub={set ? `Chọn một trò chơi để ôn ${set.name}` : 'Chọn một trò chơi, rồi chọn bộ từ để chơi'} />
      <p className="notice"><Info size={14} /> Các trò chơi này đang trong giai đoạn thử nghiệm (beta) nên có thể còn lỗi.</p>
      <div className="game-list">
        {GAMES.map((g) => (
          <article key={g.id}>
            <div className="game-cover"><Art id={g.id} />{g.featured && <span><Sparkles size={12} /> Nổi bật</span>}</div>
            <div className="game-body">
              <h2>{g.title}</h2>
              <p>{g.text}</p>
              {best[g.id] > 0 && <small><Trophy size={12} /> Kỷ lục: {best[g.id]} điểm</small>}
              <div className="row between">
                <button className="how" onClick={() => setHelp(g)}><CircleHelp size={16} /> Cách chơi</button>
                <Link className="btn white" to={link(g)} aria-label={`Chơi ${g.title}`}><Play size={14} /> Chơi</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      {help && (
        <Modal label={`Cách chơi ${help.title}`} onClose={() => setHelp(null)}>
          <h2>Cách chơi: {help.title}</h2>
          <ol className="steps">{help.how.map((h) => <li key={h}>{h}</li>)}</ol>
          <div className="row end"><Link className="btn white tall" to={link(help)}><Play size={14} /> Chơi ngay</Link></div>
        </Modal>
      )}
    </div>
  )
}
