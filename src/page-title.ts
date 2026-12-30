import { BRAND } from './data'
import { tr } from './i18n'

/** Names the browser tab after the heading of the page, without its decoration. */
export function showTitle(pathname: string) {
  const h1 = pathname === '/' ? undefined : document.querySelector('h1')?.cloneNode(true) as HTMLElement | undefined
  h1?.querySelectorAll('[aria-hidden], .beta, .tag-hsk').forEach((x) => x.remove())
  const name = h1?.textContent?.trim()
  document.title = name ? `${name} – ${BRAND}` : `${BRAND} – ${tr('Học tiếng Trung')}`
}
