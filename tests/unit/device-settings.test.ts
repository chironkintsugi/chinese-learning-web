import { expect, it } from 'vitest'
import { cleanSettings } from '../../src/device-settings'

it('keeps valid settings and replaces everything else', () => {
  const start = cleanSettings(null)
  expect(start).toMatchObject({ speed: '1', dictationLayout: 'stack', shadowingLayout: 'side', size: 1, collapsed: false })
  expect(cleanSettings({ speed: '1.5', tones: true, size: 4 })).toEqual({ ...start, speed: '1.5', tones: true, size: 4 })
  expect(cleanSettings({ speed: '9', shadowingLayout: 'focus', size: -1, tones: 'yes', other: 1 })).toEqual(start)
  expect(cleanSettings('broken')).toEqual(start)
})
