/** As --normal and --ease in theme.css, for what CSS cannot start at the right moment. */
const TIMING = { duration: 200, easing: 'cubic-bezier(.2, 0, 0, 1)' }

/** Lets something appear from the given look. Returns the cleanup for an effect. */
export function appear(el: Element | null, from: Keyframe) {
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const animation = el.animate([from, {}], TIMING)
  return () => animation.cancel()
}
