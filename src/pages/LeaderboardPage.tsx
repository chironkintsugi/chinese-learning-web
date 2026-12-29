import { useState } from 'react'
import { Flame, Timer, Trophy } from 'lucide-react'
import Avatar from '../components/Avatar'
import MyAvatar from '../components/MyAvatar'
import PageHeader from '../components/PageHeader'
import Segmented from '../components/Segmented'
import type { Metric, Period } from '../data'
import { formatScore, useRanking, type Ranked } from '../ranking'

const QUOTES = [
  'Nhà vô địch được tạo nên ở những lúc muốn bỏ cuộc. 🏅',
  'Mỗi ngày một chút, một năm thành nhiều. 🌱',
  'Đi chậm cũng được, miễn là đừng dừng lại. 🐢',
  'Hôm nay khó hơn hôm qua nghĩa là bạn đang tiến bộ. 💪',
]
const MEDALS = ['🥇', '🥈', '🥉']

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<Period>('week')
  const [metric, setMetric] = useState<Metric>('time')
  const { list, me } = useRanking(period, metric)
  const face = (l: Ranked, size: number) => (l.me ? <MyAvatar size={size} /> : <Avatar name={l.name} color={l.color} premium={l.premium} size={size} />)
  const streak = (l: Ranked) => l.streak > 0 && <small><Flame size={12} /> {`${l.streak} ngày`}</small>

  return (
    <div className="mid ranks">
      <PageHeader icon={Trophy} title="Bảng xếp hạng" sub="Chỉ dòng của bạn là thật. Những người khác là dữ liệu mẫu, để bạn xem thử bảng xếp hạng." />
      <p className="quote">{QUOTES[new Date().getDate() % QUOTES.length]}</p>
      <div className="row between wrap ranks-bar">
        <Segmented label="Khoảng thời gian" value={period} onChange={setPeriod} options={[{ value: 'week', label: 'Tuần' }, { value: 'month', label: 'Tháng' }]} />
        <Segmented
          label="Xếp hạng theo" value={metric} onChange={setMetric}
          options={[{ value: 'time', label: <><Timer size={14} /> Thời gian luyện tập</> }, { value: 'points', label: <><Trophy size={14} /> Điểm</> }]}
        />
      </div>

      <ol className="podium">
        {list.slice(0, 3).map((l) => (
          <li key={l.name + l.me} className={`place-${l.rank} ${l.me ? 'is-me' : ''}`}>
            <span className="medal" role="img" aria-label={`Hạng ${l.rank}`}>{MEDALS[l.rank - 1]}</span>
            {face(l, 68)}
            <b translate="no">{l.name}</b>
            <span><b>{formatScore(metric, l.value)}</b> {streak(l)}</span>
          </li>
        ))}
      </ol>
      <ol className="rank-list" start={4}>
        {list.slice(3).map((l) => (
          <li key={l.name + l.me} className={l.me ? 'is-me' : ''} aria-current={l.me || undefined}>
            <span className="rank-no">{l.rank}</span>{face(l, 36)}
            <span className="grow"><b translate="no">{l.name}</b>{l.me && <span className="chip">Bạn</span>}</span>
            {streak(l)}<b>{formatScore(metric, l.value)}</b>
          </li>
        ))}
      </ol>
      <p className="credit">{`Bạn đang ở hạng ${me.rank}`}</p>
    </div>
  )
}
