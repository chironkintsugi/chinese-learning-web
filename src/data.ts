// Sample data and configuration. Replace with a real API once there is a backend.
import {
  BookOpen, ChartNoAxesColumn, Gamepad2, Headphones, House, ListChecks,
  Mic, BookA, PenLine, Speech, Star, Trophy, type LucideIcon,
} from 'lucide-react'

export const BRAND = 'SCHINESE'

export type NavItem = { to: string; label: string; icon: LucideIcon; badge?: 'words' }

export const NAV: { title: string; items: NavItem[] }[] = [
  { title: 'Tổng quan', items: [{ to: '/', label: 'Trang chủ', icon: House }] },
  {
    title: 'Luyện tập',
    items: [
      { to: '/dictation', label: 'Dictation', icon: Headphones },
      { to: '/shadowing', label: 'Shadowing', icon: Mic },
      { to: '/speaking', label: 'Luyện nói', icon: Speech },
      { to: '/vocabulary', label: 'Luyện từ vựng', icon: BookOpen },
      { to: '/writing', label: 'Luyện viết', icon: PenLine },
      { to: '/games', label: 'Trò chơi', icon: Gamepad2 },
    ],
  },
  {
    title: 'Thư viện',
    items: [
      { to: '/video', label: 'Video của tôi', icon: Star },
      { to: '/word-lists', label: 'Danh sách từ', icon: ListChecks, badge: 'words' },
      { to: '/dictionary', label: 'Từ điển', icon: BookA },
    ],
  },
  {
    title: 'Tiến độ',
    items: [
      { to: '/leaderboard', label: 'Xếp hạng', icon: Trophy },
      { to: '/stats', label: 'Thống kê', icon: ChartNoAxesColumn },
    ],
  },
]

export type Period = 'week' | 'month'
export type Metric = 'time' | 'points'
export type Leader = { name: string; color: string; streak: number; premium?: boolean; value: number }

// Sample learners (fictional names) so the leaderboard has content until there is a server.
// [name, color, streak in days, premium, minutes this week, minutes this month, points this week, points this month]
const PEOPLE: [string, string, number, boolean, number, number, number, number][] = [
  ['Minh An', '#e0b83c', 1, false, 163, 903, 885, 4870],
  ['Thu Hà', '#b0568f', 2, true, 141, 987, 940, 5915],
  ['Nam Trần', '#5b9a34', 3, false, 128, 770, 640, 5130],
  ['Khánh Vy', '#3b7fc4', 12, true, 112, 1124, 720, 6480],
  ['Đức Long', '#5a35a8', 5, false, 109, 655, 610, 3890],
  ['Hải Yến', '#8a3fa0', 4, false, 81, 540, 455, 3120],
  ['Quốc Bảo', '#1f8a8a', 1, false, 74, 498, 410, 2760],
  ['Lan Chi', '#c2553a', 8, true, 63, 460, 380, 2540],
  ['Tuấn Kiệt', '#4a6fa5', 2, false, 47, 310, 265, 1780],
  ['Ngọc Diệp', '#a8683a', 1, false, 29, 205, 150, 990],
  ['Gia Huy', '#3f8f5b', 1, false, 12, 96, 60, 420],
]

export const leaders = (period: Period, metric: Metric): Leader[] =>
  PEOPLE.map(([name, color, streak, premium, ...v]) => ({
    name, color, streak, premium, value: v[(metric === 'time' ? 0 : 2) + (period === 'week' ? 0 : 1)],
  }))

// Sample prices in VND; replace with your real ones
export const PLANS = [
  { months: 1, label: '1 Tháng', price: 80_000 },
  { months: 3, label: '3 Tháng', price: 200_000 },
  { months: 12, label: '1 Năm', price: 600_000 },
]

export type Update = {
  version: string
  title: string
  date: string
  changes: { kind: 'new' | 'improved'; text: string }[]
}

export const UPDATES: Update[] = [
  {
    version: '0.9.0', title: 'Học mượt hơn, ít lỗi hơn 🔧', date: '28 thg 12, 2026',
    changes: [
      { kind: 'improved', text: 'Ngày nào có luyện tập đều được tính vào chuỗi' },
      { kind: 'improved', text: 'Tra từ điển bằng tiếng Việt, có dấu hay không' },
      { kind: 'improved', text: 'Trang chủ và thư viện chỉ hiện bài luyện được' },
      { kind: 'new', text: 'Tổng kết sau mỗi bài và luyện riêng câu chưa đạt' },
      { kind: 'new', text: 'Nhớ tốc độ, bố cục và các tùy chọn khi luyện' },
    ],
  },
  {
    version: '0.8.0', title: 'Từ vựng theo chuẩn HSK 3.0 📚', date: '27 thg 12, 2026',
    changes: [
      { kind: 'new', text: 'HSK 1 đến 9 đủ từ, chia theo chủ đề' },
      { kind: 'improved', text: 'Từ bạn đã học vẫn giữ nguyên lịch ôn' },
    ],
  },
  {
    version: '0.7.0', title: 'Thư viện, từ điển và cá nhân hóa 🎨', date: '24 thg 12, 2026',
    changes: [
      { kind: 'new', text: 'Từ điển Trung – Việt hơn 122.000 mục' },
      { kind: 'new', text: '10 giao diện màu, tiếng Việt và tiếng Trung' },
    ],
  },
  {
    version: '0.6.0', title: 'Từ vựng, luyện nói và trò chơi 🎮', date: '24 thg 12, 2026',
    changes: [
      { kind: 'new', text: 'Học từ HSK1–2 với 6 chế độ và lịch ôn' },
      { kind: 'new', text: '15 kịch bản luyện nói, 4 trò chơi' },
    ],
  },
  {
    version: '0.5.0', title: 'Dictation và màn hình luyện mới 🎧', date: '24 thg 12, 2026',
    changes: [
      { kind: 'new', text: 'Nghe chép chính tả bằng pinyin hoặc Hán tự' },
      { kind: 'improved', text: 'Shadowing có phụ đề, ghép câu, đổi bố cục' },
    ],
  },
  {
    version: '0.4.0', title: 'Luyện Shadowing 🎙️', date: '24 thg 12, 2026',
    changes: [
      { kind: 'new', text: 'Nghe mẫu, ghi âm và chấm điểm từng chữ' },
      { kind: 'new', text: 'Lọc bài theo chủ đề và cấp độ HSK' },
    ],
  },
  {
    version: '0.3.0', title: 'Thư viện bài học 📚', date: '24 thg 12, 2026',
    changes: [
      { kind: 'new', text: 'Bài học theo 13 chủ đề' },
      { kind: 'new', text: 'Lưu bài học yêu thích' },
    ],
  },
  {
    version: '0.2.0', title: 'Hoàn thiện trang chủ', date: '24 thg 12, 2026',
    changes: [
      { kind: 'improved', text: 'Hiển thị tốt trên điện thoại' },
      { kind: 'improved', text: 'Biểu đồ xem được từng ngày' },
    ],
  },
  { version: '0.1.0', title: 'Phiên bản đầu tiên 🎉', date: '24 thg 12, 2026', changes: [] },
]
