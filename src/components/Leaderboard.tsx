import { useState } from 'react'
import { ChevronRight, Flame, Timer, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Metric, Period } from '../data'
import { formatScore, useRanking } from '../ranking'
import Avatar from './Avatar'
import MyAvatar from './MyAvatar'
import Segmented from './Segmented'

const MEDALS = ['🥇', '🥈', '🥉']

export default function Leaderboard() {
  const [period, setPeriod] = useState<Period>('week')
  const [metric, setMetric] = useState<Metric>('time')
  const { list, me } = useRanking(period, metric)

  return (
    <section className="panel board">
      <div className="row board-head">
        <span className="tile yellow"><Trophy size={16} /></span>
        <h2>Bảng xếp hạng</h2>
        <Segmented
          label="Khoảng thời gian" variant="dark" value={period} onChange={setPeriod}
          options={[{ value: 'week', label: 'Tuần' }, { value: 'month', label: 'Tháng' }]}
        />
        <Link to="/leaderboard" className="more">Xem tất cả <ChevronRight size={12} /></Link>
      </div>
      <div className="row chips" role="group" aria-label="Xếp hạng theo">
        <button aria-pressed={metric === 'time'} onClick={() => setMetric('time')}><Timer size={12} /> Thời gian luyện</button>
        <button aria-pressed={metric === 'points'} onClick={() => setMetric('points')}><Trophy size={12} /> Điểm</button>
      </div>

      <div className="me">
        <b>#{me.rank}</b>
        <MyAvatar />
        <span className="who">Bạn</span>
        <span className="score amber">{formatScore(metric, me.value)}</span>
      </div>
      <ol className="leaders">
        {list.slice(0, 3).map((l, i) => (
          <li key={l.name}>
            <span className="medal" role="img" aria-label={`Hạng ${i + 1}`}>{MEDALS[i]}</span>
            {l.me ? <MyAvatar /> : <Avatar name={l.name} color={l.color} premium={l.premium} />}
            <span className="who"><span translate="no">{l.name}</span><small><Flame size={9} /> {`${l.streak} ngày`}</small></span>
            <span className="score">{formatScore(metric, l.value)}</span>
          </li>
        ))}
      </ol>
      <p className="credit">Những người khác là dữ liệu mẫu.</p>
    </section>
  )
}
