import { Hammer, SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'

export default function ComingSoon({ title, missing }: { title: string; missing?: boolean }) {
  return (
    <>
      <PageHeader title={title} />
      <Nothing icon={missing ? SearchX : Hammer} text={missing ? 'Đường dẫn này không tồn tại.' : 'Trang này đang được xây dựng.'}>
        <Link to="/" className="btn outline tall">Về trang chủ</Link>
      </Nothing>
    </>
  )
}
