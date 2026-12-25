import { useState } from 'react'
import { Download, ImageUp, Mail, Trash2, Upload, UserRound } from 'lucide-react'
import { useAccount } from '../account'
import { explainFailure } from '../api'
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
  const { profile, saveProfile, restore: addBackup, erase: eraseHere } = useStore()
  const { user } = useAccount()
  // Only what was typed: the profile itself may still arrive from the server
  const [typed, setTyped] = useState<{ first?: string; last?: string }>({})
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null)
  const form = { first: profile.first, last: profile.last, ...typed }
  const changed = (['first', 'last'] as const).some((k) => form[k].trim() !== profile[k])
  const edit = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => { setTyped({ ...typed, [k]: e.target.value }); setNote(null) }

  const send = async (change: Parameters<typeof saveProfile>[0], done: string) => {
    setBusy(true)
    setNote(null)
    try {
      await saveProfile(change)
      setNote({ ok: true, text: done })
      return true
    } catch (e) {
      setNote({ ok: false, text: explainFailure(e) })
      return false
    } finally {
      setBusy(false)
    }
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    const next = { first: form.first.trim(), last: form.last.trim() }
    if (!next.first && !next.last) return setNote({ ok: false, text: 'Hãy nhập tên hoặc họ.' })
    if (await send(next, 'Đã cập nhật hồ sơ.')) setTyped((now) => (now === typed ? {} : now)) // keep what was typed meanwhile
  }
  const upload = async (file?: File) => {
    if (!file) return
    const avatar = await shrink(file).catch(() => null)
    if (avatar) await send({ avatar }, 'Đã đổi ảnh.')
    else setNote({ ok: false, text: 'Không đọc được ảnh này. Hãy chọn ảnh JPG hoặc PNG.' })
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
      if (!confirm(tr('Thêm dữ liệu trong file vào tài khoản? Những gì đang có vẫn được giữ, và mọi thiết bị của bạn đều nhận được.'))) return
      addBackup(data)
      setNote({ ok: true, text: 'Đã khôi phục dữ liệu.' })
    } catch {
      setNote({ ok: false, text: 'File này không phải bản sao lưu của app.' })
    }
  }
  const erase = () => {
    if (!confirm(tr('Xóa tiến độ, từ đã lưu và video khỏi trình duyệt này? Những gì đã đồng bộ vẫn còn trong tài khoản và trên các thiết bị khác.'))) return
    eraseHere()
    setNote({ ok: true, text: 'Đã xóa dữ liệu khỏi trình duyệt này.' })
  }

  return (
    <div className="wide profile-page">
      <h1 className="sr-only">Hồ sơ</h1>
      <section className="row avatar-row">
        <MyAvatar size={96} />
        <div>
          <h2>Ảnh đại diện</h2>
          <p className="muted">Ảnh JPG hoặc PNG, được lưu trong tài khoản của bạn.</p>
          <div className="row end start-row">
            <label className="btn outline file-pick"><ImageUp size={14} /> Đổi ảnh<input type="file" accept="image/*" className="sr-only" disabled={busy} onChange={(e) => { void upload(e.target.files?.[0]); e.target.value = '' }} /></label>
            {profile.avatar && <button className="btn outline" disabled={busy} onClick={() => send({ avatar: '' }, 'Đã gỡ ảnh.')}>Gỡ ảnh</button>}
          </div>
        </div>
      </section>
      <section>
        <h2>Thông tin cá nhân</h2>
        <p className="muted">Tên hiển thị của bạn, giống nhau trên mọi thiết bị.</p>
        <form className="profile-form" onSubmit={save}>
          <label className="full">Email<span className="field"><Mail size={16} /><input type="email" value={user?.email ?? ''} readOnly aria-describedby="email-hint" /></span><small id="email-hint" className="muted">Email của tài khoản, chưa thể thay đổi.</small></label>
          <label>Tên<span className="field"><UserRound size={16} /><input value={form.first} onChange={edit('first')} maxLength={40} autoComplete="given-name" /></span></label>
          <label>Họ<span className="field"><UserRound size={16} /><input value={form.last} onChange={edit('last')} maxLength={40} autoComplete="family-name" /></span></label>
          <div className="full row between"><span role="status" className={note?.ok ? 'good' : 'error'}>{note?.text}</span><button className="btn white tall" disabled={!changed || busy}>Cập nhật</button></div>
        </form>
      </section>
      <SignInMethods />
      <section>
        <h2>Dữ liệu học tập</h2>
        <p className="muted">Tiến độ được lưu trong trình duyệt này và tự đồng bộ với tài khoản của bạn khi có mạng.</p>
        <div className="row wrap data-actions">
          <button className="btn outline tall" onClick={backup}><Download size={14} /> Tải bản sao lưu</button>
          <label className="btn outline tall file-pick"><Upload size={14} /> Khôi phục từ file<input type="file" accept=".json,application/json" className="sr-only" onChange={(e) => { void restore(e.target.files?.[0]); e.target.value = '' }} /></label>
          <button className="btn outline tall danger" onClick={erase}><Trash2 size={14} /> Xóa dữ liệu trên máy này</button>
        </div>
      </section>
    </div>
  )
}
