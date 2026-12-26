import { useDeferredValue, type ReactNode } from 'react'

type Props = {
  /** Stands in until then. */
  instead?: ReactNode
  children: ReactNode
}

/** For the heavy part of a page: the rest is shown at once, so that a click in the menu answers without a pause. */
export default function Later({ instead, children }: Props) {
  return useDeferredValue(true, false) ? children : instead
}

/** Lesson cards on their way. */
export function LessonsLater() {
  return (
    <div className="lessons" role="status">
      <span className="sr-only">Đang tải bài học…</span>
      {Array.from({ length: 10 }, (_, i) => <i key={i} className="skeleton card" />)}
    </div>
  )
}
