import { useState } from 'react'
import { Download, ImageUp, Mail, Trash2, Upload, UserRound } from 'lucide-react'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import { downloadBackup } from '../backup'
import ConfirmDialog from '../components/ConfirmDialog'
import MyAvatar from '../components/MyAvatar'
import PageHeader from '../components/PageHeader'
import SignInMethods from '../components/SignInMethods'
import SyncStatus from '../components/SyncStatus'
import { useStore } from '../store'
import { useToast } from '../toast'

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
  const { profile, saveProfile, restore: replaceAll, erase: eraseAll } = useStore()
  const { user } = useAccount()
  const toast = useToast()
  // Only what was typed: the profile itself may still arrive from the server
  const [typed, setTyped] = useState<{ first?: string; last?: string }>({})
  const [busy, setBusy] = useState<'name' | 'upload' | 'remove' | null>(null)
  const [problem, setProblem] = useState<{ text: string; data?: boolean } | null>(null) // data: about the learning data, shown there
  const [asking, setAsking] = useState<'erase' | { restore: unknown; name: string } | null>(null)
  const form = { first: profile.first, last: profile.last, ...typed }
  const changed = (['first', 'last'] as const).some((k) => form[k].trim() !== profile[k])
  const edit = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => { setTyped({ ...typed, [k]: e.target.value }); setProblem(null) }

  const send = async (change: Parameters<typeof saveProfile>[0], done: string, what: typeof busy) => {
    setBusy(what)
    setProblem(null)
    try {
      await saveProfile(change)
      toast({ text: done })
      return true
    } catch (e) {
      setProblem({ text: explainFailure(e) })
      return false
    } finally {
      setBusy(null)
    }
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    const next = { first: form.first.trim(), last: form.last.trim() }
    if (!next.first && !next.last) return setProblem({ text: 'Hãy nhập tên hoặc họ.' })
    if (await send(next, 'Đã cập nhật hồ sơ.', 'name')) setTyped((now) => (now === typed ? {} : now)) // keep what was typed meanwhile
  }
  const upload = async (file?: File) => {
    if (!file) return
    const avatar = await shrink(file).catch(() => null)
    if (avatar) await send({ avatar }, 'Đã đổi ảnh.', 'upload')
    else setProblem({ text: 'Không đọc được ảnh này. Hãy chọn ảnh JPG hoặc PNG.' })
  }
  const chooseBackup = async (file?: File) => {
    if (!file) return
    const data = await file.text().then(JSON.parse).catch(() => null)
    if (!Array.isArray(data?.checkins)) return setProblem({ text: 'File này không phải bản sao lưu của app.', data: true })
    setProblem(null)
    setAsking({ restore: data, name: file.name })
  }
  const replace = (action: () => Promise<void>, done: string) => async () => {
    await action()
    toast({ text: done })
  }
  const backupFirst = <button type="button" className="btn outline" onClick={downloadBackup}><Download size={14} /> Tải bản sao lưu</button>

  return (
    <div className="profile-page">
      <PageHeader icon={UserRound} title="Hồ sơ" />
      <section className="row avatar-row">
        <MyAvatar size={96} />
        <div>
          <h2>Ảnh đại diện</h2>
          <p className="muted">Ảnh JPG hoặc PNG, được lưu trong tài khoản của bạn.</p>
          <div className="row end start-row">
            <label className="btn outline file-pick" aria-busy={busy === 'upload'}><ImageUp size={14} /> Đổi ảnh<input type="file" accept="image/*" className="sr-only" disabled={!!busy} onChange={(e) => { void upload(e.target.files?.[0]); e.target.value = '' }} /></label>
            {profile.avatar && <button className="btn outline" disabled={!!busy} aria-busy={busy === 'remove'} onClick={() => send({ avatar: '' }, 'Đã gỡ ảnh.', 'remove')}>Gỡ ảnh</button>}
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
          <div className="full row between"><span role="status" className="error">{!problem?.data && problem?.text}</span><button className="btn white tall" disabled={!changed || !!busy} aria-busy={busy === 'name'}>Cập nhật</button></div>
        </form>
      </section>
      <SignInMethods />
      <section>
        <h2>Dữ liệu học tập</h2>
        <p className="muted">Tiến độ được lưu trong trình duyệt này và tự đồng bộ với tài khoản của bạn khi có mạng.</p>
        <SyncStatus />
        <div className="row wrap data-actions">
          <button className="btn outline tall" onClick={downloadBackup}><Download size={14} /> Tải bản sao lưu</button>
          <label className="btn outline tall file-pick"><Upload size={14} /> Khôi phục từ file<input type="file" accept=".json,application/json" className="sr-only" onChange={(e) => { void chooseBackup(e.target.files?.[0]); e.target.value = '' }} /></label>
          <button className="btn outline tall danger" onClick={() => { setProblem(null); setAsking('erase') }}><Trash2 size={14} /> Xóa toàn bộ dữ liệu</button>
        </div>
        <p role="status" className="error">{problem?.data && problem.text}</p>
      </section>
      {asking === 'erase' && (
        <ConfirmDialog title="Xóa toàn bộ dữ liệu học?" action="Xóa toàn bộ dữ liệu" danger typed run={replace(eraseAll, 'Đã xóa dữ liệu học tập.')} onClose={() => setAsking(null)}>
          <p>Toàn bộ tiến độ, từ đã lưu và video sẽ bị xóa khỏi tài khoản và mọi thiết bị của bạn. Không thể hoàn tác, trừ khi bạn có bản sao lưu.</p>
          {backupFirst}
        </ConfirmDialog>
      )}
      {asking && asking !== 'erase' && (
        <ConfirmDialog title="Thay dữ liệu bằng bản sao lưu?" item={asking.name} action="Thay dữ liệu" danger run={replace(() => replaceAll(asking.restore), 'Đã khôi phục dữ liệu.')} onClose={() => setAsking(null)}>
          <p>Những gì đang có trong tài khoản và trên mọi thiết bị của bạn sẽ bị thay bằng dữ liệu trong file. Hãy tải bản sao lưu hiện tại nếu bạn còn muốn giữ.</p>
          {backupFirst}
        </ConfirmDialog>
      )}
    </div>
  )
}
