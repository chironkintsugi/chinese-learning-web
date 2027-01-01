import { FilePen, FileUp, Hammer, Headphones, LayoutDashboard, type LucideIcon, ScrollText, SlidersHorizontal, Tags, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAccount } from '../account'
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
  const admin = useAccount().role === 'admin'
  return (
    <>
      <PageHeader icon={LayoutDashboard} title="Tổng quan" sub={admin ? 'Bạn là quản trị viên.' : 'Bạn là biên tập viên.'} />
      <p className="notice"><Hammer size={16} /> <span>{admin ? 'Đọc file PDF, lấy bài từ link và phần quản lý người học đang được xây dựng.' : 'Đọc file PDF và lấy bài từ link đang được xây dựng.'}</span></p>
      <ul className="list-grid">
        <Card to="/admin/lessons" icon={Headphones} title="Danh sách bài nghe" text="Dán link YouTube và phụ đề để làm bài dictation và shadowing, luyện thử rồi xuất bản." />
        <Card to="/admin/articles" icon={FilePen} title="Danh sách bài" text="Dán hoặc mở một bài tiếng Trung; máy tách câu, thêm phiên âm, gợi ý chủ đề và cấp độ. Duyệt xong thì xuất bản ngay hoặc hẹn giờ." />
        <Card to="/admin/import" icon={FileUp} title="Tải nhiều bài" text="Tải lên nhiều file Word, văn bản hoặc một bảng CSV; xem trước, bỏ bài trùng, hoàn tác cả lượt." />
        <Card to="/admin/topics" icon={Tags} title="Chủ đề" text={admin ? 'Đổi tên, thứ tự, từ nhận biết; ẩn hoặc gộp chủ đề.' : 'Xem các chủ đề của bài đọc và từ nhận biết.'} />
        <Card to="/admin/classifier" icon={SlidersHorizontal} title="Bộ phân loại" text="Dán một bài để xem máy gợi ý chủ đề nào và vì sao." />
        {admin && <Card to="/admin/team" icon={UsersRound} title="Đội ngũ" text="Thêm biên tập viên, đổi hoặc gỡ vai trò." />}
        {admin && <Card to="/admin/log" icon={ScrollText} title="Nhật ký" text="Xem ai đã làm gì trong khu quản trị, lúc nào." />}
      </ul>
    </>
  )
}
