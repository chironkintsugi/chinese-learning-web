import type { ReactNode } from 'react'

type Props = { hue: number; emoji: string; hanzi?: string; youtubeId?: string; children?: ReactNode }

/** Cover image: the YouTube thumbnail if there is one, otherwise a colored background with Chinese characters. */
export default function Cover({ hue, emoji, hanzi, youtubeId, children }: Props) {
  return (
    <div
      className="cover"
      style={{ background: `linear-gradient(135deg, hsl(${hue} 45% 34%), hsl(${(hue + 45) % 360} 50% 17%))` }}
    >
      {youtubeId ? (
        <img src={`https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`} alt="" loading="lazy" />
      ) : (
        <span className="cover-art" aria-hidden="true">
          <span className="cover-emoji">{emoji}</span>
          {hanzi && <span lang="zh-CN">{hanzi}</span>}
        </span>
      )}
      {children}
    </div>
  )
}
