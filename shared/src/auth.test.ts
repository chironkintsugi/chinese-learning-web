import { describe, expect, it } from 'vitest'
import { ConfirmReset, Login, Register } from './auth.ts'

const email = 'an@example.com'

describe('Register', () => {
  it('treats spaces around the email and capital letters as the same address', () =>
    expect(Register.parse({ email: ' An@Example.com ', password: '0123456789' }).email).toBe(email))
  it('needs a password of 10 to 200 characters', () => {
    const ok = (n: number) => Register.safeParse({ email, password: 'x'.repeat(n) }).success
    expect([9, 10, 200, 201].map(ok)).toEqual([false, true, true, false])
  })
  it('keeps spaces in the password and drops unknown fields', () =>
    expect(Register.parse({ email, password: ' 12345678 ', premiumUntil: 9 })).toEqual({ email, password: ' 12345678 ' }))
  it('refuses something that is no email', () => expect(Register.safeParse({ email: 'an', password: '0123456789' }).success).toBe(false))
})

it('ConfirmReset needs a new password that is long enough', () => {
  const ok = (password: string) => ConfirmReset.safeParse({ id: '00000000-0000-4000-8000-000000000001', code: '012345', password }).success
  expect(['x'.repeat(9), 'x'.repeat(10)].map(ok)).toEqual([false, true])
})

it('Login accepts a short password, so that the answer is "wrong" and not "too short"', () =>
  expect(Login.safeParse({ email, password: 'x' }).success).toBe(true))
