import type { ReactNode } from 'react'
import { useWords } from '../use-words'

/** Shows its content once the levels of these words have loaded. */
export default function WithWords({ words, className, children }: { words: { id: string }[]; className?: string; children: () => ReactNode }) {
  const { ready, failed, retry } = useWords(words)
  if (ready) return children()
  if (failed) return <div className="empty" role="alert"><p>Không tải được từ của cấp này. Hãy kiểm tra mạng rồi thử lại.</p><button className="btn outline" onClick={retry}>Thử lại</button></div>
  return <div className={className} role="status"><span className="sr-only">Đang tải từ…</span>{[0, 1, 2, 3].map((i) => <i key={i} className="skeleton tall" />)}</div>
}
