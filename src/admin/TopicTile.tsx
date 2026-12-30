import type { Topic } from '@schinese/shared'

/** Emoji of a topic on its color; dark in every theme, like Cover. */
export default function TopicTile({ emoji, color }: Pick<Topic, 'emoji' | 'color'>) {
  return <span className="tile staff-emoji" aria-hidden="true" style={{ background: `linear-gradient(135deg, hsl(${color} 45% 34%), hsl(${(color + 45) % 360} 50% 17%))` }}>{emoji}</span>
}
