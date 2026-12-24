import { useState } from 'react'
import { Download, ImageUp, Mail, Trash2, Upload, UserRound } from 'lucide-react'
import MyAvatar from '../components/MyAvatar'
import SignInMethods from '../components/SignInMethods'
import { tr } from '../i18n'
import { dayKey, KEY, useStore } from '../store'

/** Center-crops the photo to a square and shrinks it to fit in browser storage. */
async function shrink(file: File) {
  const img = await createImageBitmap(file)
  const side = Math.min(img.width, img.height)
  const c = document.createElement('canvas')
  c.width = c.height = 192
  c.getContext('2d')!.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 192, 192)
  return c.toDataURL('image/jpeg', 0.85)
}

export default function ProfilePage() {
  const { profile, saveProfile, replaceAll } = useStore()
  const [form, setForm] = useState({ first: profile.first, last: profile.last, email: profile.email })
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null)
  const changed = (['first', 'last', 'email'] as const).some((k) => form[k].trim() !== profile[k])
  const edit = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => { setForm({ ...form, [k]: e.target.value }); setNote(null) }

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    const next = { first: form.first.trim(), last: form.last.trim(), email: form.email.trim() }
    if (!next.first && !next.last) return setNote({ ok: false, text: 'Hãy nhập tên hoặc họ.' })
    saveProfile(next)
    setForm(next)
    setNote({ ok: true, text: 'Đã cập nhật hồ sơ.' })
  }
  const upload = async (file?: File) => {
    if (!file) return
    try {
      saveProfile({ avatar: await shrink(file) })
      setNote(null)
    } catch {
      setNote({ ok: false, text: 'Không đọc được ảnh này. Hãy chọn ảnh JPG hoặc PNG.' })
    }
  }
  const backup = () => {
    const url = URL.createObjectURL(new Blob([localStorage.getItem(KEY) ?? '{}'], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `hoc-tieng-trung-${dayKey(new Date())}.json`
    a.click()
    URL.revokeObjectURL(url)
  }
  const restore = async (file?: File) => {
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (!data || typeof data !== 'object' || !Array.isArray(data.checkins)) throw new Error('format')
      if (!confirm(tr('Thay toàn bộ dữ liệu hiện tại bằng dữ liệu trong file?'))) return
      replaceAll(data)
      const p = { first: '', last: '', email: '', ...data.profile }
      setForm({ first: p.first, last: p.last, email: p.email })
      setNote({ ok: true, text: 'Đã khôi phục dữ liệu.' })
    } catch {
      setNote({ ok: false, text: 'File này không phải bản sao lưu của app.' })
    }
  }
  const erase = () => {
    if (!confirm(tr('Xóa toàn bộ tiến độ, từ đã lưu, video và hồ sơ trên máy này? Không thể hoàn tác.'))) return
    replaceAll({})
    setForm({ first: '', last: '', email: '' })
    setNote({ ok: true, text: 'Đã xóa dữ liệu.' })
  }

  return (
    <div className="wide profile-page">
      <h1 className="sr-only">Hồ sơ</h1>
      <section className="row avatar-row">
        <MyAvatar size={96} />
        <div>
          <h2>Ảnh đại diện</h2>
          <p className="muted">Ảnh JPG hoặc PNG, chỉ lưu trên máy này.</p>
          <div className="row end start-row">
            <label className="btn outline file-pick"><ImageUp size={14} /> Đổi ảnh<input type="file" accept="image/*" className="sr-only" onChange={(e) => { void upload(e.target.files?.[0]); e.target.value = '' }} /></label>
            {profile.avatar && <button className="btn outline" onClick={() => saveProfile({ avatar: '' })}>Gỡ ảnh</button>}
          </div>
        </div>
      </section>
      <section>
        <h2>Thông tin cá nhân</h2>
        <p className="muted">Cập nhật thông tin chi tiết và liên hệ của bạn.</p>
        <form className="profile-form" onSubmit={save}>
          <label className="full">Email<span className="field"><Mail size={16} /><input type="email" value={form.email} onChange={edit('email')} placeholder="Không bắt buộc" autoComplete="email" /></span></label>
          <label>Tên<span className="field"><UserRound size={16} /><input value={form.first} onChange={edit('first')} maxLength={40} autoComplete="given-name" /></span></label>
          <label>Họ<span className="field"><UserRound size={16} /><input value={form.last} onChange={edit('last')} maxLength={40} autoComplete="family-name" /></span></label>
          <div className="full row between"><span role="status" className={note?.ok ? 'good' : 'error'}>{note?.text}</span><button className="btn white tall" disabled={!changed}>Cập nhật</button></div>
        </form>
      </section>
      <SignInMethods />
      <section>
        <h2>Dữ liệu học tập</h2>
        <p className="muted">Tiến độ được lưu trong trình duyệt này. Hãy tải bản sao lưu trước khi đổi máy hoặc xóa dữ liệu duyệt web.</p>
        <div className="row wrap data-actions">
          <button className="btn outline tall" onClick={backup}><Download size={14} /> Tải bản sao lưu</button>
          <label className="btn outline tall file-pick"><Upload size={14} /> Khôi phục từ file<input type="file" accept=".json,application/json" className="sr-only" onChange={(e) => { void restore(e.target.files?.[0]); e.target.value = '' }} /></label>
          <button className="btn outline tall danger" onClick={erase}><Trash2 size={14} /> Xóa toàn bộ dữ liệu</button>
        </div>
      </section>
    </div>
  )
}
