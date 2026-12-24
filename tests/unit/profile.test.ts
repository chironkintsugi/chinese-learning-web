import { expect, it } from 'vitest'
import { shownProfile } from '../../src/store'

const none = { first: '', last: '', email: '', avatar: '' }
const local = { first: 'An', last: '', email: 'old@example.com', avatar: 'data:x' }
const google = { first: 'Bình', last: 'Trần', avatar: '', saved: false }

it('a profile saved in the account counts alone, also where it is empty', () => {
  expect(shownProfile({ ...google, saved: true }, local)).toEqual({ first: 'Bình', last: 'Trần', avatar: '' })
  expect(shownProfile({ first: '', last: '', avatar: '', saved: true }, local)).toEqual({ first: '', last: '', avatar: '' })
})

it('before that, the name of this browser goes before the one from Google, and they are never mixed', () => {
  expect(shownProfile(google, local)).toEqual({ first: 'An', last: '', avatar: 'data:x' })
  expect(shownProfile(google, none)).toEqual({ first: 'Bình', last: 'Trần', avatar: '' })
  expect(shownProfile(undefined, none)).toEqual({ first: '', last: '', avatar: '' })
})
