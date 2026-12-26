import { useState } from 'react'
import { Crown, Star, Trash2, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import AddVideoDialog from '../components/AddVideoDialog'
import Carousel from '../components/Carousel'
import ConfirmDialog from '../components/ConfirmDialog'
import LessonCard from '../components/LessonCard'
import { LESSONS, NEW_LESSONS } from '../lessons'
import { FREE_VIDEOS, useStore, type Video as OwnVideo } from '../store'
import { useToast } from '../toast'

export default function Videos() {
  const { videos, removeVideo, favorites, isPremium, canAddVideo } = useStore()
  const toast = useToast()
  const saved = favorites.flatMap((id) => LESSONS.find((l) => l.id === id) ?? [])
  const [adding, setAdding] = useState(false)
  const [removing, setRemoving] = useState<OwnVideo | null>(null)

  return (
    <div className="wide library">
      <header className="lib-top">
        <span className="tile yellow"><Star size={18} /></span>
        <div><h1>Video của tôi</h1><p>Các bài học bạn đã lưu</p></div>
      </header>
      <div className="library-body">
        <section className="promo">
          <small><Crown size={14} /> {isPremium ? 'Premium đang bật' : 'Tính năng Premium'}</small>
          <h2>Thêm video YouTube vào thư viện</h2>
          <p>{isPremium ? 'Biến bất kỳ video nào có phụ đề thành bài học dictation và shadowing tương tác.' : `Gói miễn phí thêm được ${FREE_VIDEOS} video. Nâng cấp Premium để thêm không giới hạn và biến video thành bài học dictation, shadowing tương tác.`}</p>
          <div className="row promo-actions">
            {canAddVideo && <button className={`btn tall ${isPremium ? 'white' : 'outline'}`} onClick={() => setAdding(true)}><Video size={16} /> Thêm video {!isPremium && <span>({videos.length}/{FREE_VIDEOS})</span>}</button>}
            {!isPremium && <Link className="btn white tall" to="/premium"><Crown size={16} /> Nâng cấp Premium</Link>}
          </div>
        </section>

        {videos.length > 0 && (
          <section className="block">
            <div className="head"><h2>Video đã thêm</h2><span className="count">{videos.length}</span></div>
            <div className="lessons">
              {videos.map((v) => (
                <div key={v.id} className="own-video">
                  {v.lesson ? <LessonCard lesson={v.lesson} /> : (
                    <a className="lesson" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">
                      <div className="cover"><img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" /></div>
                      <div className="lesson-body"><h3>{v.title}</h3><small>Mở trên YouTube</small></div>
                    </a>
                  )}
                  <button className="link-btn" aria-label={`Xóa ${v.title}`} onClick={() => setRemoving(v)}><Trash2 size={13} /> Xóa</button>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="block">
          <div className="head"><h2>Bài học mới</h2></div>
          <Carousel label="Bài học mới" perView={5}>{NEW_LESSONS.map((l) => <LessonCard key={l.id} lesson={l} compact />)}</Carousel>
        </section>

        {saved.length ? (
          <section className="block">
            <div className="head"><h2>Bài học yêu thích</h2><span className="count">{saved.length}</span></div>
            <div className="lessons">{saved.map((l) => <LessonCard key={l.id} lesson={l} />)}</div>
          </section>
        ) : (
          <div className="nothing">
            <span className="nothing-icon"><Star size={30} /></span>
            <h2>Chưa có bài học nào được lưu</h2>
            <p>Nhấn ngôi sao trên một bài học để lưu vào đây.</p>
            <Link className="btn outline tall" to="/dictation">Khám phá bài học</Link>
          </div>
        )}
      </div>
      {adding && <AddVideoDialog onClose={() => setAdding(false)} />}
      {removing && (
        <ConfirmDialog title="Xóa video này?" item={removing.title} action="Xóa video" danger run={() => { removeVideo(removing.id); toast({ text: 'Đã xóa video', item: removing.title }) }} onClose={() => setRemoving(null)}>
          <p>{removing.lesson ? 'Bài học và điểm luyện của video cũng bị xóa, trên mọi thiết bị. Không thể hoàn tác.' : 'Video sẽ bị xóa khỏi thư viện trên mọi thiết bị.'}</p>
        </ConfirmDialog>
      )}
    </div>
  )
}
