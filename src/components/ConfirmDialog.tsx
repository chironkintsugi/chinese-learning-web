import { useState, type ReactNode } from 'react'
import { explainFailure } from '../api'
import { tr } from '../i18n'
import { plain } from '../words'
import Modal from './Modal'

const WORD = tr('XÓA')
/** As in PasswordField: where a <dialog> puts the focus when it opens. */
const first = (el: HTMLElement | null) => el?.setAttribute('autofocus', '')

type Props = {
  title: string
  /** Name of the thing it is about, as the learner wrote it. */
  item?: string
  /** What the main button says and does, never just "OK". */
  action: string
  /** Something is lost: the button is red, and Enter does not press it by accident. */
  danger?: boolean
  /** For what cannot be brought back: a word has to be typed first. */
  typed?: boolean
  /** While it runs, the dialog waits; it then closes, or stays and says what went wrong. false: stay, there is more to ask. */
  run: () => unknown
  onClose: () => void
  /** What will happen. */
  children: ReactNode
}

export default function ConfirmDialog({ title, item, action, danger, typed, run, onClose, children }: Props) {
  const [word, setWord] = useState('')
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<unknown>(null)
  const ready = !typed || plain(word.trim()) === plain(WORD)
  const close = () => { if (!busy) onClose() }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy || !ready) return
    setBusy(true)
    setFailure(null)
    try {
      if (await run() !== false) return onClose()
    } catch (e) {
      setFailure(e)
    }
    setBusy(false)
  }

  return (
    <Modal label={title} onClose={close}>
      <form onSubmit={submit}>
        <h2>{title}</h2>
        {item && <p className="confirm-item" translate="no"><b>{item}</b></p>}
        <div className="confirm-text">{children}</div>
        {typed && <label><span><span>Gõ</span> <b translate="no">{WORD}</b> <span>để xác nhận</span></span><input ref={first} value={word} onChange={(e) => setWord(e.target.value)} disabled={busy} autoComplete="off" autoCapitalize="characters" spellCheck={false} /></label>}
        {failure !== null && <p className="error" role="alert">{explainFailure(failure)}</p>}
        <div className="row end">
          <button ref={danger && !typed ? first : undefined} type="button" className="btn outline tall" disabled={busy} onClick={close}>Huỷ</button>
          <button ref={danger ? undefined : first} className={`btn tall ${danger ? 'red' : 'white'}`} disabled={busy || !ready} aria-busy={busy}>{action}</button>
        </div>
      </form>
    </Modal>
  )
}
