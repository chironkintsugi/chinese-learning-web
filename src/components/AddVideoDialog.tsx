import { useState } from 'react'
import { Crown, FileUp } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { toSentences } from '../custom'
import { FREE_VIDEOS, useStore } from '../store'
import { useToast } from '../toast'
import Modal from './Modal'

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
  const [hsk, setHsk] = useState(3)
  const [subs, setSubs] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { addVideo, canAddVideo, videos } = useStore()
  const navigate = useNavigate()
  const toast = useToast()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = youtubeId(url.trim())
    if (!id) return setError('Link YouTube chưa đúng. Ví dụ: https://youtu.be/xxxxxxxxxxx')
    if (!canAddVideo && !videos.some((v) => v.id === id)) return setError('Bạn đã dùng hết số video của gói miễn phí.')
    const name = title.trim() || 'Video chưa đặt tên'
    if (!subs.trim()) {
      addVideo({ id, title: name })
      toast({ text: 'Đã thêm video', item: name })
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
      toast({ text: 'Đã thêm video', item: name })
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
        <div className="two">
          <label>Tên video (không bắt buộc)<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
          <label>Cấp độ
            <select value={hsk} onChange={(e) => setHsk(+e.target.value)}>{[1, 2, 3, 4, 5, 6].map((l) => <option key={l} value={l}>HSK {l}</option>)}</select>
          </label>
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
          <button className="btn green tall" disabled={busy} aria-busy={busy}>Thêm video</button>
        </div>
      </form>
    </Modal>
  )
}
