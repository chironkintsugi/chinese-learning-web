/**
 * Interface language switching. Text in JSX is written in Vietnamese; when Chinese is selected, the JSX runtime in
 * jsx-runtime.ts looks up each string in zh.ts. Elements with translate="no" (word meanings, sentence translations) are left alone.
 */
import { PATTERNS, ZH } from './zh'

export type Lang = 'vi' | 'zh'
const KEY = 'clw:lang'

function read(): Lang {
  try {
    return localStorage.getItem(KEY) === 'zh' ? 'zh' : 'vi'
  } catch {
    return 'vi'
  }
}
export const lang = read()
export const locale = lang === 'zh' ? 'zh-CN' : 'vi-VN'

/** Reloads the page so that every rendered string is translated again; progress is already in localStorage. */
export function setLang(next: Lang) {
  if (next === lang) return
  localStorage.setItem(KEY, next)
  location.reload()
}

/** Call directly for strings outside JSX (document.title, confirm…). */
export function tr(text: string): string {
  if (lang === 'vi') return text
  const key = text.trim()
  if (!key || !/\p{L}/u.test(key)) return text
  let out: string | undefined = ZH[key]
  if (out === undefined) {
    const p = PATTERNS.find(([re]) => re.test(key))
    if (p) out = key.replace(p[0], p[1])
  }
  if (out === undefined) {
    if (import.meta.env.DEV) ((window as any).__missing ??= new Set()).add(key)
    return text
  }
  return text.replace(key, () => out)
}
