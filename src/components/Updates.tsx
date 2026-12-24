import { Calendar, Sparkles, Wrench } from 'lucide-react'
import { UPDATES, type Update } from '../data'

export default function Updates({ items = UPDATES }: { items?: Update[] }) {
  return (
    <div className="updates">
      {items.map((u, i) => (
        <article key={u.version} className={i === 0 ? 'latest' : ''}>
          <p className="version">v{u.version} {i === 0 && <span>Mới nhất</span>}</p>
          <h3>{u.title}</h3>
          <small><Calendar size={12} /> {u.date}</small>
          <ul>
            {u.changes.map((c) => (
              <li key={c.text}>
                <span className={`tag ${c.kind}`}>
                  {c.kind === 'new' ? <Sparkles size={10} /> : <Wrench size={10} />}
                  {c.kind === 'new' ? 'Mới' : 'Cải thiện'}
                </span>
                <span className="change">{c.text}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
