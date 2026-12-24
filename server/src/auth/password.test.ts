import { expect, it } from 'vitest'
import { hashPassword, verifyPassword } from './password.js'

it('hashes with Argon2id and a new salt each time', async () => {
  const [a, b] = await Promise.all([hashPassword('mật khẩu dài'), hashPassword('mật khẩu dài')])
  expect(a).toMatch(/^\$argon2id\$v=19\$m=19456,t=2,p=1\$/)
  expect(a).not.toBe(b)
  expect(await verifyPassword(a, 'mật khẩu dài')).toBe(true)
  expect(await verifyPassword(a, 'mật khẩu dai')).toBe(false)
})

it('accepts the same letters typed on a device that decomposes them', async () =>
  expect(await verifyPassword(await hashPassword('mật khẩu dài'.normalize('NFC')), 'mật khẩu dài'.normalize('NFD'))).toBe(true))
