import { useState } from 'react'
import { useStore } from '../store'
import ConfirmDialog from './ConfirmDialog'

type Props = {
  /** Also on every other device. */
  everywhere?: boolean
  onClose: () => void
}

export default function SignOutDialog({ everywhere = false, onClose }: Props) {
  const { signOut } = useStore()
  const [unsent, setUnsent] = useState(false)

  const leave = async () => {
    // After signing out the page is left, so the dialog keeps waiting until then
    if (await signOut(everywhere, unsent)) return new Promise(() => {})
    setUnsent(true)
    return false
  }

  // Another key: the warning starts as a new dialog, with the focus on the safe button
  return unsent ? (
    <ConfirmDialog key="unsent" title="Đăng xuất và bỏ phần chưa gửi?" action="Vẫn đăng xuất" danger run={leave} onClose={onClose}>
      <p>Một số thay đổi chưa gửi được lên tài khoản và sẽ mất nếu bạn đăng xuất. Hãy kiểm tra kết nối rồi thử lại sau để giữ chúng.</p>
    </ConfirmDialog>
  ) : (
    <ConfirmDialog key="ask" title={everywhere ? 'Đăng xuất khỏi mọi thiết bị?' : 'Đăng xuất?'} action="Đăng xuất" run={leave} onClose={onClose}>
      <p>{everywhere ? 'Mọi trình duyệt và thiết bị, kể cả máy này, sẽ phải đăng nhập lại.' : 'Tiến độ học vẫn được giữ trong tài khoản và được gỡ khỏi trình duyệt này.'}</p>
    </ConfirmDialog>
  )
}
