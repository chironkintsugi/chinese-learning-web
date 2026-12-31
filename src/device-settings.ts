import { useState } from 'react'
import { SPEEDS, type Speed } from './components/SpeedPicker'

export type Layout = 'side' | 'stack' | 'focus'

const DEFAULTS = {
  collapsed: false,
  speed: '1' as Speed, audioOnly: false, subtitles: true,
  dictationLayout: 'stack' as Layout, shadowingLayout: 'side' as Layout,
  auto: false, hideMeaning: false, tones: false, size: 1,
  model: true, pinyin: true, meaning: false, scoring: true,
  readPinyin: true, readMeaning: false,
}
export type DeviceSettings = typeof DEFAULTS

const CHOICES: { [K in keyof DeviceSettings]?: readonly DeviceSettings[K][] } = {
  speed: SPEEDS,
  dictationLayout: ['side', 'stack', 'focus'],
  shadowingLayout: ['side', 'stack'],
  size: [0, 1, 2, 3, 4],
}

/** Fills in what is missing and drops what is not one of the possible values. */
export function cleanSettings(raw: unknown): DeviceSettings {
  const saved = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const valid = Object.entries(DEFAULTS).map(([k, start]) => {
    const choices = CHOICES[k as keyof DeviceSettings] as readonly unknown[] | undefined
    const ok = Object.hasOwn(saved, k) && (choices ? choices.includes(saved[k]) : typeof saved[k] === typeof start)
    return [k, ok ? saved[k] : start]
  })
  return Object.fromEntries(valid) as DeviceSettings
}

const KEY = 'clw:settings'
function read() {
  try {
    return cleanSettings(JSON.parse(localStorage.getItem(KEY) ?? 'null'))
  } catch {
    return cleanSettings(null)
  }
}

/** How somebody likes to practice on this device. Stays in the browser like the theme and is not synced. */
export function useDeviceSettings() {
  const [settings, setSettings] = useState(read)
  const change = (next: Partial<DeviceSettings>) => {
    setSettings((s) => ({ ...s, ...next }))
    try {
      // Read again, because another part of the page or another tab may have saved something else
      localStorage.setItem(KEY, JSON.stringify({ ...read(), ...next }))
    } catch {
      // No storage: the choice lasts until the page is left
    }
  }
  return [settings, change] as const
}
