import type { ReactNode } from 'react'
import { ArrowLeft, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

type Props = {
  title: ReactNode
  /** One sentence or a few numbers under the title. */
  sub?: ReactNode
  /** For pages of the menu: the icon they have there. */
  icon?: LucideIcon
  /** For pages below another one. */
  back?: { to: string; label: ReactNode }
  /** What can be done here, at the right. */
  children?: ReactNode
}

/** The top of every page, so that titles have one size and one place. */
export default function PageHeader({ title, sub, icon: Icon, back, children }: Props) {
  return (
    <>
      {back && <Link className="back" to={back.to}><ArrowLeft size={14} /> <span>{back.label}</span></Link>}
      <header className="hero">
        {Icon && <span className="tile gray"><Icon size={20} /></span>}
        <div className="grow">
          <h1>{title}</h1>
          {sub && <p>{sub}</p>}
        </div>
        {children && <div className="row hero-actions">{children}</div>}
      </header>
    </>
  )
}
