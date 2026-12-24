/**
 * Đổi ngôn ngữ giao diện. Chữ trong JSX viết bằng tiếng Việt; khi chọn tiếng Trung, bộ dựng JSX ở
 * jsx-runtime.ts tra từng chuỗi trong zh.ts. Phần tử có translate="no" (nghĩa của từ, bản dịch câu) giữ nguyên.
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

/** Tải lại trang để mọi chuỗi đã dựng được dịch lại; tiến độ học đã nằm trong localStorage. */
export function setLang(next: Lang) {
  if (next === lang) return
  localStorage.setItem(KEY, next)
  location.reload()
}

/** Dùng trực tiếp cho chuỗi nằm ngoài JSX (document.title, confirm…). */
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
