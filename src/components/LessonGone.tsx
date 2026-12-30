import { CloudAlert } from 'lucide-react'
import { refreshLibrary, useLibrary } from '../library'
import ComingSoon from '../pages/ComingSoon'
import { useStore } from '../store'
import Nothing from './Nothing'

export function NoConnection({ retry }: { retry: () => void }) {
  return (
    <Nothing icon={CloudAlert} alert title="Chưa tải được bài học" text="Bài này cần kết nối mạng trong lần mở đầu tiên. Hãy kiểm tra mạng rồi thử lại.">
      <button className="btn outline tall" onClick={retry}>Thử lại</button>
    </Nothing>
  )
}

/** For an address whose lesson is unknown here: it may be a new one that this browser has not heard of yet. */
export default function LessonGone({ id }: { id: string }) {
  const { status } = useLibrary()
  const { syncing, trySync } = useStore()
  // Those that ship with the app are all known
  if (status === 'ready' || !/^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id)) return <ComingSoon title="Không tìm thấy bài học" missing />
  if (status === 'failed' || syncing.status === 'failed') return <NoConnection retry={() => { void trySync(); void refreshLibrary() }} />
  return <i className="skeleton tall" />
}
