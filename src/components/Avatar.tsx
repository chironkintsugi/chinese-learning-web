import { Crown, UserRound } from 'lucide-react'

type Props = { name: string; color: string; size?: number; premium?: boolean; src?: string }

export default function Avatar({ name, color, size = 28, premium, src }: Props) {
  return (
    <span
      className={`avatar ${premium ? 'is-premium' : ''}`}
      style={{ width: size, height: size, background: color, fontSize: size * 0.45 }}
      aria-hidden="true" translate="no"
    >
      {src ? <img src={src} alt="" /> : name.trim() ? name.trim().split(/\s+/).pop()![0] : <UserRound size={size * 0.5} />}
      {premium && <i><Crown size={8} /></i>}
    </span>
  )
}
