import { useState } from 'react'
import { CloudAlert, CloudCheck, CloudUpload, HardDrive, Info } from 'lucide-react'
import { locale } from '../i18n'
import { useStore } from '../store'

/** How long to explain why the data here was replaced. */
const EXPLAIN = 7 * 24 * 3_600_000

const STATUS = {
  done: { Icon: CloudCheck, text: 'Đã đồng bộ với tài khoản.' },
  waiting: { Icon: CloudUpload, text: 'Đang chờ đồng bộ…' },
  failed: { Icon: CloudAlert, text: 'Chưa đồng bộ được với tài khoản. App sẽ tự thử lại; bạn cứ học tiếp.' },
}

/** Whether the progress has reached the account, and what went wrong if not. */
export default function SyncStatus() {
  const { syncing: { status, saved, replacedAt }, trySync } = useStore()
  const [busy, setBusy] = useState(false)
  const [now] = useState(Date.now)
  const { Icon, text } = STATUS[status]

  const retry = async () => {
    setBusy(true)
    await trySync()
    setBusy(false)
  }

  return (
    <div className="sync-status">
      <div className="row wrap">
        <p role="status" className={`row ${status}`}><Icon size={16} /> <span>{text}</span></p>
        {status === 'failed' && <button className="btn outline" disabled={busy} aria-busy={busy} onClick={retry}>Thử lại ngay</button>}
      </div>
      {!saved && <p role="alert" className="row error"><HardDrive size={16} /> <span>Trình duyệt không còn chỗ hoặc không cho lưu dữ liệu. Đừng đóng trang khi chưa đồng bộ xong, nếu không phần vừa học sẽ mất. Nếu bạn đã thêm nhiều video, hãy xóa bớt để có chỗ.</span></p>}
      {replacedAt !== undefined && now - replacedAt < EXPLAIN && <p className="row muted"><Info size={16} /> <span>{`Ngày ${new Date(replacedAt).toLocaleDateString(locale)}, dữ liệu học ở đây đã được thay bằng dữ liệu của tài khoản, vì tài khoản đã bị xóa dữ liệu hoặc được khôi phục từ bản sao lưu.`}</span></p>}
    </div>
  )
}
