export const THEMES = [
  { id: 'light', label: 'Sáng', color: '' },
  { id: 'dark', label: 'Tối', color: '' },
  { id: 'purple-light', label: 'Tím Sáng', color: '#9333ea' },
  { id: 'purple-dark', label: 'Tím Tối', color: '#a78bfa' },
  { id: 'pink-light', label: 'Hồng Sáng', color: '#db2777' },
  { id: 'pink-dark', label: 'Hồng Tối', color: '#f472b6' },
  { id: 'blue-light', label: 'Xanh Sáng', color: '#2563eb' },
  { id: 'blue-dark', label: 'Xanh Tối', color: '#60a5fa' },
  { id: 'red-light', label: 'Đỏ Sáng', color: '#dc2626' },
  { id: 'red-dark', label: 'Đỏ Tối', color: '#f87171' },
]

// index.html đọc cùng khóa này trước khi vẽ trang để không bị nháy màu
export const currentTheme = () => document.documentElement.dataset.theme ?? 'dark'
export function setTheme(id: string) {
  document.documentElement.dataset.theme = id
  localStorage.setItem('clw:theme', id)
}
