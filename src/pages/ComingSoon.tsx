import { Hammer, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ComingSoon({ title, icon: Icon = Hammer, missing }: { title: string; icon?: LucideIcon; missing?: boolean }) {
  return (
    <>
      <header className="hero"><h1>{title}</h1></header>
      <div className="empty">
        <Icon size={28} />
        <p>{missing ? 'Đường dẫn này không tồn tại.' : 'Trang này đang được xây dựng.'}</p>
        <Link to="/" className="btn outline">Về trang chủ</Link>
      </div>
    </>
  )
}
