import { useState } from 'react'
import { Crown, FileUp, Info } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { toSentences } from '../custom'
import { FREE_VIDEOS, useStore } from '../store'
import { useToast } from '../toast'
import Modal from './Modal'
import PickMenu from './PickMenu'

function youtubeId(input: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`)
    const host = url.hostname.replace(/^(www|m)\./, '')
    const id =
      host === 'youtu.be' ? url.pathname.slice(1)
      : host === 'youtube.com' ? url.searchParams.get('v') ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]
      : null
    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}

export default function AddVideoDialog({ onClose }: { onClose: () => void }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [level, setLevel] = useState<number | null>(null)
  const [subs, setSubs] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { addVideo, canAddVideo, videos } = useStore()
  const navigate = useNavigate()
  const toast = useToast()
  const known = videos.find((v) => v.id === youtubeId(url.trim()))
  const hsk = level ?? known?.lesson?.hsk ?? 3

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = youtubeId(url.trim())
    if (!id) return setError('Link YouTube chưa đúng. Ví dụ: https://youtu.be/xxxxxxxxxxx')
    if (!canAddVideo && !known) return setError('Bạn đã dùng hết số video của gói miễn phí.')
    const name = title.trim() || known?.title || 'Video chưa đặt tên'
    const done = { text: known ? 'Đã cập nhật video' : 'Đã thêm video', item: name }
    if (!subs.trim()) {
      addVideo({ id, title: name, ...(known?.lesson && { lesson: { ...known.lesson, title: name, hsk } }) })
      toast(done)
      onClose()
      return navigate('/video')
    }
    setBusy(true)
    try {
      const sentences = await toSentences(subs)
      if (!sentences.length) return setError('Không tìm thấy câu tiếng Trung nào trong phụ đề.')
      const minutes = Math.max(1, Math.round((sentences.at(-1)!.end ?? sentences.length * 5) / 60))
      const lesson = { id: `yt-${id}`, hsk, minutes, title: name, youtubeId: id, hanzi: '', emoji: '🎬', hue: 210, sentences }
      addVideo({ id, title: name, lesson })
      toast(done)
      onClose()
      navigate(`/dictation/${lesson.id}`)
    } catch {
      setError('Không tạo được phiên âm. Kiểm tra mạng rồi thử lại.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal label="Thêm video" onClose={onClose} className="wide-modal">
      <form onSubmit={submit}>
        <h2>Thêm video</h2>
        <label>
          Link YouTube
          <input autoFocus value={url} aria-invalid={!!error} onChange={(e) => { setUrl(e.target.value); setError('') }} placeholder="https://www.youtube.com/watch?v=…" />
        </label>
        {known && <p className="notice" role="status"><Info size={16} /> <span>{known.lesson
          ? subs.trim() ? 'Bạn đã có video này. Phụ đề mới sẽ thay phụ đề cũ.' : 'Bạn đã có video này. Phụ đề cũ được giữ lại nếu bạn không dán phụ đề mới.'
          : 'Bạn đã có video này. Dán phụ đề để biến nó thành bài luyện.'}</span></p>}
        <div className="two">
          <label>Tên video (không bắt buộc)<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
          <div className="pick-field">
            <span aria-hidden="true">Cấp độ</span>
            <PickMenu className="set-picker" label="Cấp độ" value={String(hsk)} onChange={(v) => setLevel(+v)} options={[1, 2, 3, 4, 5, 6].map((l) => ({ value: String(l), label: `HSK ${l}` }))} />
          </div>
        </div>
        <label>
          Phụ đề tiếng Trung (để luyện Dictation và Shadowing)
          <textarea rows={6} value={subs} onChange={(e) => { setSubs(e.target.value); setError('') }} placeholder={'0:03 你好！\n0:05 今天天气很好。'} />
        </label>
        <p className="muted small-text">Dán nội dung SRT, VTT hoặc bản chép lời của YouTube (mở video → Thêm → Hiện bản chép lời). Dòng tiếng Việt ngay dưới câu tiếng Trung được dùng làm bản dịch. Để trống nếu chỉ muốn lưu video.</p>
        <label className="file-pick"><FileUp size={14} /> Chọn file .srt hoặc .vtt
          <input type="file" accept=".srt,.vtt,.txt" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setSubs(await f.text()) }} />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        {!canAddVideo && <p className="muted small-text"><Crown size={12} /> Gói miễn phí thêm được {FREE_VIDEOS} video. <Link className="link" to="/premium" onClick={onClose}>Nâng cấp Premium</Link></p>}
        <div className="row end">
          <button type="button" className="btn outline tall" onClick={onClose}>Huỷ</button>
          <button className="btn white tall" disabled={busy} aria-busy={busy}>{known ? 'Cập nhật video' : 'Thêm video'}</button>
        </div>
      </form>
    </Modal>
  )
}
