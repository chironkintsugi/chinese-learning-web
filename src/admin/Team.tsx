import { useCallback, useEffect, useState } from 'react'
import { Plus, UsersRound } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Member, Role } from '@schinese/shared'
import { useAccount } from '../account'
import Avatar from '../components/Avatar'
import ConfirmDialog from '../components/ConfirmDialog'
import PageHeader from '../components/PageHeader'
import Segmented from '../components/Segmented'
import { useToast } from '../toast'
import { deleteMember, getTeam, patchMember, postMember, useAsk } from './api'
import LoadFailed from './LoadFailed'
import { usePasswordAgain } from './password-again'

const ROLES: { value: Role; label: string }[] = [{ value: 'editor', label: 'Biên tập viên' }, { value: 'admin', label: 'Quản trị viên' }]
const RIGHTS: Record<Role, string> = {
  editor: 'Soạn và sửa bài nghe, bài đọc của mình, gửi duyệt bài nghe; xem bài của người khác, chủ đề và bộ phân loại. Gửi duyệt bài đọc đang được xây dựng.',
  admin: 'Làm được mọi việc trong khu quản trị, kể cả thêm và gỡ người khác.',
}
const nameOf = (m: Member) => `${m.first} ${m.last}`.trim()

type DialogProps = { onClose: () => void; onDone: () => Promise<void> }
type MemberProps = DialogProps & { member: Member; self: boolean }

function AddDialog({ onClose, onDone }: DialogProps) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('editor')
  const { run, field } = usePasswordAgain()
  const toast = useToast()
  const add = async () => {
    const member = await postMember({ email, role })
    toast({ text: 'Đã thêm vào đội ngũ:', item: member.email })
    await onDone()
  }
  return (
    <ConfirmDialog title="Thêm người vào đội ngũ" action="Thêm" run={() => run(add)} onClose={onClose}>
      <label className="staff-field">Email của tài khoản
        {/* React's autoFocus is too early for a <dialog>, see PasswordField */}
        <input ref={(el) => el?.setAttribute('autofocus', '')} type="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" />
      </label>
      <div className="staff-field"><span>Vai trò</span><Segmented label="Vai trò" value={role} options={ROLES} onChange={setRole} /></div>
      <p>{RIGHTS[role]}</p>
      {field}
    </ConfirmDialog>
  )
}

function ChangeDialog({ member, self, onClose, onDone }: MemberProps) {
  const { run, field } = usePasswordAgain()
  const toast = useToast()
  const role: Role = member.role === 'admin' ? 'editor' : 'admin'
  const change = async () => {
    await patchMember(member.id, { role })
    toast({ text: role === 'admin' ? 'Đã chuyển thành quản trị viên:' : 'Đã chuyển thành biên tập viên:', item: member.email })
    await onDone()
  }
  return (
    <ConfirmDialog title={role === 'admin' ? 'Chuyển thành quản trị viên?' : 'Chuyển thành biên tập viên?'} item={member.email} action="Đổi vai trò" run={() => run(change)} onClose={onClose}>
      <p>{RIGHTS[role]}</p>
      {self && <p>Đây là tài khoản của bạn: bạn sẽ không còn quản lý được đội ngũ và xem nhật ký.</p>}
      {field}
    </ConfirmDialog>
  )
}

function RemoveDialog({ member, self, onClose, onDone }: MemberProps) {
  const { run, field } = usePasswordAgain()
  const toast = useToast()
  const remove = async () => {
    await deleteMember(member.id)
    toast({ text: 'Đã gỡ khỏi đội ngũ:', item: member.email })
    await onDone()
  }
  return (
    <ConfirmDialog title="Gỡ khỏi đội ngũ?" item={member.email} action="Gỡ" danger run={() => run(remove)} onClose={onClose}>
      <p>{self ? 'Đây là tài khoản của bạn: bạn sẽ không vào được khu quản trị nữa. Việc học không bị ảnh hưởng.' : 'Người này không vào được khu quản trị nữa, có hiệu lực ngay. Tài khoản và việc học của họ không bị ảnh hưởng.'}</p>
      {field}
    </ConfirmDialog>
  )
}

/** Everybody with a role. */
export default function Team() {
  const { user, refresh } = useAccount()
  const ask = useAsk()
  const navigate = useNavigate()
  const [team, setTeam] = useState<Member[] | null>(null)
  const [failure, setFailure] = useState<unknown>(null)
  const [dialog, setDialog] = useState<'add' | { what: 'change' | 'remove'; member: Member } | null>(null)

  const load = useCallback(async () => {
    try {
      setTeam((await ask(getTeam())).items)
      setFailure(null)
    } catch (e) {
      setFailure(e)
    }
  }, [ask])
  useEffect(() => { void load() }, [load])

  const self = dialog !== null && dialog !== 'add' && dialog.member.id === user?.id
  /** Whoever gave up their own rights cannot stay on this page. */
  const leave = async (to: string) => {
    navigate(to)
    await refresh().catch(() => {})
  }
  const close = () => setDialog(null)
  const admins = team?.filter((m) => m.role === 'admin').length
  return (
    <div className="mid">
      <PageHeader icon={UsersRound} title="Đội ngũ" sub="Những người vào được khu quản trị.">
        {team && <button className="btn white tall" onClick={() => setDialog('add')}><Plus size={16} /> Thêm người</button>}
      </PageHeader>
      {failure !== null ? <LoadFailed failure={failure} again={load} /> : !team ? <i className="skeleton tall" /> : (
        <ul className="staff-list">
          {team.map((m) => (
            <li key={m.id}>
              <Avatar name={nameOf(m)} color="#2f6690" size={36} />
              <div className="grow staff-name">
                <b translate="no">{nameOf(m) || m.email}</b>{m.id === user?.id && <span className="chip">Bạn</span>}
                {nameOf(m) && <small translate="no">{m.email}</small>}
              </div>
              <span className="staff-role">{ROLES.find((r) => r.value === m.role)!.label}</span>
              {m.role === 'admin' && admins === 1 ? <small>Cần ít nhất một quản trị viên</small> : (
                <div className="row staff-actions">
                  <button className="btn outline" onClick={() => setDialog({ what: 'change', member: m })}>Đổi vai trò</button>
                  <button className="btn outline danger" onClick={() => setDialog({ what: 'remove', member: m })}>Gỡ</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {dialog === 'add' ? <AddDialog onClose={close} onDone={load} />
        : dialog?.what === 'change' ? <ChangeDialog member={dialog.member} self={self} onClose={close} onDone={self ? () => leave('/admin') : load} />
        : dialog && <RemoveDialog member={dialog.member} self={self} onClose={close} onDone={self ? () => leave('/') : load} />}
    </div>
  )
}
