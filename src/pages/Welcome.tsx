import { LogIn } from 'lucide-react'
import { Logo } from '../components/Sidebar'
import MyAvatar from '../components/MyAvatar'
import { BRAND } from '../data'
import { useStore } from '../store'

/** Màn hình sau khi đăng xuất. Chưa có máy chủ tài khoản nên chỉ có hồ sơ trên máy này. */
export default function Welcome() {
  const { name, setSignedOut } = useStore()
  return (
    <main className="welcome">
      <div className="brand-link"><Logo /> {BRAND}</div>
      <MyAvatar size={88} />
      <h1>Bạn đã đăng xuất</h1>
      <p className="muted">Tiến độ học vẫn được giữ trên máy này.</p>
      <button className="btn white tall" onClick={() => setSignedOut(false)}><LogIn size={16} /> <span>Vào lại với tên</span> <span translate="no">{name}</span></button>
    </main>
  )
}
