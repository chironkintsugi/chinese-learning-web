import { Hammer, LayoutDashboard, type LucideIcon, ScrollText, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAccount } from '../account'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'

const Card = ({ to, icon: Icon, title, text }: { to: string; icon: LucideIcon; title: string; text: string }) => (
  <li>
    <Link className="level-card" to={to}>
      <div className="level-top"><span className="tile gray"><Icon size={20} /></span><h2>{title}</h2></div>
      <p className="muted">{text}</p>
    </Link>
  </li>
)

export default function Overview() {
  const { role } = useAccount()
  if (role !== 'admin') {
    return (
      <>
        <PageHeader icon={LayoutDashboard} title="Tổng quan" sub="Bạn là biên tập viên." />
        <Nothing icon={Hammer} title="Phần soạn bài đang được xây dựng" text="Khi hoàn thành, bạn sẽ soạn, tải lên và gửi duyệt bài đọc tiếng Trung ở đây." />
      </>
    )
  }
  return (
    <>
      <PageHeader icon={LayoutDashboard} title="Tổng quan" sub="Bạn là quản trị viên." />
      <p className="notice"><Hammer size={16} /> <span>Phần bài đọc, chủ đề, tải lên và người học đang được xây dựng.</span></p>
      <ul className="list-grid">
        <Card to="/admin/team" icon={UsersRound} title="Đội ngũ" text="Thêm biên tập viên, đổi hoặc gỡ vai trò." />
        <Card to="/admin/log" icon={ScrollText} title="Nhật ký" text="Xem ai đã làm gì trong khu quản trị, lúc nào." />
      </ul>
    </>
  )
}
