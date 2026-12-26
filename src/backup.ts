import { dayKey, KEY } from './store'

/** Saves all learning data as a file. */
export function downloadBackup() {
  const url = URL.createObjectURL(new Blob([localStorage.getItem(KEY) ?? '{}'], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `hoc-tieng-trung-${dayKey(new Date())}.json`
  a.click()
  URL.revokeObjectURL(url)
}
