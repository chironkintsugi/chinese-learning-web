import { useState } from 'react'
import { Check, ChevronDown, Crown, Info, Sparkles } from 'lucide-react'
import ConfirmDialog from '../components/ConfirmDialog'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import Segmented from '../components/Segmented'
import { PLANS } from '../data'
import { locale } from '../i18n'
import { FREE_VIDEOS, FREE_WORDS, useStore } from '../store'

const FEATURES = ['Tra từ điển thả ga', 'Luyện Shadowing cùng video YouTube', 'Luyện Dictation cho mọi trình độ', 'Theo dõi tiến độ học chi tiết', 'Thêm video tùy ý để luyện tập']
const EXTRA = ['Lưu từ không giới hạn', 'Thêm video không giới hạn', 'Huy hiệu Premium trên bảng xếp hạng']
const FAQ = [
  ['App chạy được trên trình duyệt và thiết bị nào?', 'App chạy trên các trình duyệt mới ở máy tính và điện thoại. Chấm điểm giọng nói cần Chrome hoặc Edge; giọng đọc mẫu cần máy có giọng tiếng Trung.'],
  ['Gói Free và Premium khác gì nhau?', `Gói Free lưu được ${FREE_WORDS} từ và thêm được ${FREE_VIDEOS} video. Premium bỏ cả hai giới hạn này. Các bài luyện, từ vựng và trò chơi đều dùng được ở cả hai gói.`],
  ['Hết hạn Premium thì dữ liệu có mất không?', 'Không. Từ và video đã lưu vẫn còn, bạn chỉ không thêm mới được khi đã vượt giới hạn của gói Free.'],
  ['Dữ liệu học của tôi nằm ở đâu?', 'Trong tài khoản của bạn và trong trình duyệt bạn đang dùng. Đăng nhập trên máy khác là thấy lại tiến độ.'],
]

export default function Billing() {
  const { isPremium, premiumUntil, setPremium, savedIds, videos } = useStore()
  const [months, setMonths] = useState(3)
  const [paying, setPaying] = useState(false)
  const plan = PLANS.find((p) => p.months === months)!
  const price = `${plan.price.toLocaleString(locale)} ₫`

  const activate = () => {
    const d = new Date(isPremium ? premiumUntil : Date.now())
    d.setMonth(d.getMonth() + plan.months)
    setPremium(d.getTime())
    setPaying(false)
  }
  const [stopping, setStopping] = useState(false)
  const usage = (label: string, used: number, limit: number) => (
    <div className="usage">
      <div className="row between"><b>{label}</b><span>{isPremium ? <>{used} · Không giới hạn</> : <>{used} / {limit} đã sử dụng</>}</span></div>
      <progress max={limit} value={isPremium ? 0 : Math.min(used, limit)} aria-label={label} />
    </div>
  )

  return (
    <>
      <PageHeader icon={Crown} title="Chi tiết đăng ký" />
      <section className="bill-box">
        <div className="bill-row"><span>Gói hiện tại</span><span className="tag-hsk">{isPremium ? 'Premium' : 'Miễn phí'}</span></div>
        <div className="bill-row"><span>Trạng thái đăng ký</span><span className="tag-hsk hollow">{isPremium ? `Hết hạn ${new Date(premiumUntil).toLocaleDateString(locale)}` : 'Chưa đăng ký'}</span></div>
        {usage('Từ đã lưu', savedIds.size, FREE_WORDS)}
        {usage('Video đã thêm', videos.length, FREE_VIDEOS)}
        {isPremium && <div className="row end"><button className="btn outline" onClick={() => setStopping(true)}>Tắt Premium</button></div>}
      </section>

      <section className="offer">
        <span className="deal">Bản dùng thử</span>
        <div className="offer-price">
          <h2>Premium</h2>
          <Segmented label="Thời hạn" value={`${months}`} onChange={(m) => setMonths(Number(m))} options={PLANS.map((p) => ({ value: `${p.months}`, label: p.label }))} />
          <p className="price">{plan.price.toLocaleString(locale)}<small>₫</small></p>
          <p className="muted">Giá mẫu. App chưa thu tiền: bạn bật thử miễn phí trên máy này.</p>
          <button className="btn white big start" onClick={() => setPaying(true)}>{isPremium ? 'Gia hạn' : 'Dùng thử miễn phí'}</button>
        </div>
        <div className="offer-list">
          <ul>{FEATURES.map((f) => <li key={f}><Check size={16} className="good" /> <span>{f}</span></li>)}</ul>
          <ul>{EXTRA.map((f) => <li key={f}><Sparkles size={16} /> <span>{f}</span></li>)}</ul>
        </div>
      </section>

      <section className="faq" aria-label="Câu hỏi thường gặp">
        {FAQ.map(([q, a]) => <details key={q}><summary>{q}<ChevronDown size={16} /></summary><p>{a}</p></details>)}
      </section>

      {stopping && (
        <ConfirmDialog title="Tắt Premium?" action="Tắt Premium" run={() => setPremium(0)} onClose={() => setStopping(false)}>
          <p>Bạn sẽ quay về gói miễn phí ngay. Từ và video đã lưu vẫn còn, nhưng khi vượt giới hạn thì chưa thêm mới được.</p>
        </ConfirmDialog>
      )}
      {paying && (
        <Modal label="Đăng ký Premium" onClose={() => setPaying(false)}>
          <h2>Đăng ký Premium</h2>
          <div className="bill-row"><span>{plan.label}</span><b>{price}</b></div>
          <p className="notice"><Info size={14} /> <span>Web chưa nối cổng thanh toán nên sẽ không thu tiền. Bạn có thể kích hoạt thử để dùng các tính năng Premium trên máy này.</span></p>
          <div className="row end"><button className="btn outline tall" onClick={() => setPaying(false)}>Huỷ</button><button className="btn white tall" onClick={activate}>Kích hoạt thử</button></div>
        </Modal>
      )}
    </>
  )
}
