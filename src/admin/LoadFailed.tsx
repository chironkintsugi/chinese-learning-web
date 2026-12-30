import { useState } from 'react'
import { CloudAlert } from 'lucide-react'
import { explainFailure } from '../api'
import Nothing from '../components/Nothing'

/** Stands where a page of the admin area could not be loaded. */
export default function LoadFailed({ failure, again }: { failure?: unknown; again: () => Promise<unknown> }) {
  const [busy, setBusy] = useState(false)
  const retry = async () => {
    setBusy(true)
    await again()
    setBusy(false)
  }
  return (
    <Nothing alert icon={CloudAlert} title="Chưa tải được trang này" text={explainFailure(failure)}>
      <button className="btn outline tall" disabled={busy} aria-busy={busy} onClick={retry}>Thử lại</button>
    </Nothing>
  )
}
