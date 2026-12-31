import { Link } from 'react-router-dom'
import type { ReadingItem } from '@schinese/shared'
import { locale } from '../i18n'
import { hskText } from '../scenarios'
import { nameOf } from '../topic-name'
import TopicTile from './TopicTile'

/** An article in a list. list: the filters of the list it stands in, for the way back. */
export default function ReadingCard({ article: a, list = '' }: { article: ReadingItem; list?: string }) {
  const [topic] = a.topics
  return (
    <li>
      <Link className="level-card reading-card" to={`/reading/${a.id}`} state={{ list }}>
        <div className="level-top"><TopicTile {...topic} /><h2 lang="zh-CN">{a.title}</h2></div>
        <span className="row wrap">
          <span className="tag-hsk">{hskText(a.level)}</span>
          {a.topics.map((t) => <span key={t.slug} className="chip" translate="no">{nameOf(t)}</span>)}
          {!a.translated && <span className="chip">Chưa dịch đủ</span>}
        </span>
        <small>{`${a.hanzi.toLocaleString(locale)} chữ Hán`}</small>
      </Link>
    </li>
  )
}
