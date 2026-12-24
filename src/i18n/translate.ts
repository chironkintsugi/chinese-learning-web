import { lang, tr } from './index'

const ATTRS = ['title', 'aria-label', 'placeholder', 'alt'] as const
const child = (c: unknown) => (typeof c === 'string' ? tr(c) : c)

/** Translates the child strings and labels of an HTML tag; component props are left alone because they end up as HTML tags anyway. */
export function translate(type: unknown, props: any) {
  if (lang === 'vi' || !props || props.translate === 'no' || String(props.lang).startsWith('zh')) return props
  const c = props.children
  const text = typeof c === 'string' || (Array.isArray(c) && c.some((x) => typeof x === 'string'))
  const host = typeof type === 'string' || typeof type === 'symbol' // symbol: Fragment
  if (!host) return text ? { ...props, children: Array.isArray(c) ? c.map(child) : child(c) } : props
  const attrs = ATTRS.filter((a) => typeof props[a] === 'string')
  if (!text && !attrs.length) return props
  const next = { ...props }
  if (text) next.children = Array.isArray(c) ? c.map(child) : child(c)
  for (const a of attrs) next[a] = tr(props[a])
  return next
}
