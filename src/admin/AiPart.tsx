import { useState } from 'react'
import { Info } from 'lucide-react'
import { AiSettings, type AiStatus } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import { locale } from '../i18n'
import { useToast } from '../toast'
import { putAi, useAsk } from './api'

const dollars = (n: number) => n.toLocaleString(locale, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: n && n < 0.1 ? 4 : 2 })
const { minValue, maxValue } = AiSettings.shape.budget

/** When the AI is asked, and what it may cost. Shown only when the server has a key. */
export default function AiPart({ ai, onSaved }: { ai: AiStatus; onSaved: (ai: AiStatus) => void }) {
  const { role } = useAccount()
  const ask = useAsk()
  const toast = useToast()
  const [typed, setTyped] = useState<string | null>(null)
  const [chosen, setChosen] = useState<boolean | null>(null)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<unknown>(null)

  const auto = chosen ?? ai.auto
  const budget = typed === null ? ai.budget : typed.trim() ? AiSettings.shape.budget.safeParse(Number(typed)).data : undefined
  const dirty = auto !== ai.auto || budget !== ai.budget
  const reset = () => { setTyped(null); setChosen(null) }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy || budget === undefined) return
    setBusy(true)
    setProblem(null)
    try {
      onSaved(await ask(putAi({ budget, auto })))
      reset()
      toast({ text: 'Đã lưu phần AI' })
    } catch (e) {
      setProblem(e)
    }
    setBusy(false)
  }
  const aboutAuto = <><b>Tự hỏi khi lưu hoặc tải bài lên</b><small>Chỉ những bài mà bộ đếm từ chưa chắc. Tắt thì biên tập viên vẫn bấm nút để hỏi được.</small></>
  const aboutBudget = <><b>Ngân sách mỗi tháng (USD)</b><small>Hết ngân sách thì AI không được hỏi nữa cho tới đầu tháng sau (giờ UTC). 0 là không hỏi.</small></>
  return (
    <form className="staff-numbers" aria-label="Hỏi AI" onSubmit={submit} noValidate>
      <section>
        <div className="head"><h2>Hỏi AI</h2></div>
        <p className="muted">Khi bộ đếm từ chưa chắc về chủ đề, Claude của Anthropic được hỏi. Biên tập viên cũng nhờ nó dịch nháp được. Chỉ tiêu đề, câu và bản dịch của bài đọc được gửi đi, không có gì về người học hay đội ngũ.</p>
        <div className="staff-spent">
          <p>{`Tháng này đã dùng ${dollars(ai.spent)} trên ${dollars(ai.budget)}`}</p>
          <progress aria-label="Ngân sách AI đã dùng" max={ai.budget || 1} value={ai.budget ? Math.min(ai.spent, ai.budget) : 1} />
        </div>
        {ai.usedUp && <p className="notice"><Info size={16} /> <span>Ngân sách tháng này đã hết nên AI không được hỏi nữa. Bài chưa chắc chủ đề chờ ở mục Cần chọn chủ đề; mọi việc khác vẫn làm được.</span></p>}
        <ul className="staff-list">
          <li>
            {role === 'admin' ? <><label className="grow" htmlFor="ai-auto">{aboutAuto}</label><input id="ai-auto" type="checkbox" checked={auto} disabled={busy} onChange={(e) => setChosen(e.target.checked)} /></>
              : <><div className="grow">{aboutAuto}</div><span className="staff-role">{ai.auto ? 'Bật' : 'Tắt'}</span></>}
          </li>
          <li>
            {role === 'admin' ? (
              <>
                <label className="grow" htmlFor="ai-budget">{aboutBudget}</label>
                <input id="ai-budget" type="number" inputMode="decimal" min={minValue!} max={maxValue!} step={0.5} disabled={busy} value={typed ?? String(ai.budget)} aria-invalid={budget === undefined} onChange={(e) => setTyped(e.target.value)} />
                {budget === undefined && <p className="error" role="alert">{`Nhập số từ ${minValue} đến ${maxValue!.toLocaleString(locale)}.`}</p>}
              </>
            ) : <><div className="grow">{aboutBudget}</div><span className="staff-role">{dollars(ai.budget)}</span></>}
          </li>
        </ul>
      </section>
      {problem !== null && <p className="error" role="alert">{explainFailure(problem)}</p>}
      {role === 'admin' && (
        <div className="row staff-bar">
          <span className="grow" />
          <button type="button" className="btn outline tall" disabled={busy || !dirty} onClick={reset}>Huỷ</button>
          <button className="btn white tall" disabled={busy || !dirty || budget === undefined} aria-busy={busy}>Lưu</button>
        </div>
      )}
    </form>
  )
}
