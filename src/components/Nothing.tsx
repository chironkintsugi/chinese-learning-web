import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

type Props = {
  icon: LucideIcon
  title?: string
  /** What is missing, or what to do about it. */
  text: ReactNode
  /** Something went wrong, so it is read out at once. */
  alert?: boolean
  /** One action, a .btn.tall. */
  children?: ReactNode
}

/** Stands where there is nothing to show, or where it could not be loaded. */
export default function Nothing({ icon: Icon, title, text, alert, children }: Props) {
  return (
    <div className="nothing" role={alert ? 'alert' : undefined}>
      <span className="nothing-icon"><Icon size={28} /></span>
      {title && <h2>{title}</h2>}
      <p>{text}</p>
      {children}
    </div>
  )
}
