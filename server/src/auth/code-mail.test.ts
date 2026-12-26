import { describe, expect, it } from 'vitest'
import { codeMail, resetMail } from './code-mail.js'

describe.each([['codeMail', codeMail], ['resetMail', resetMail]])('%s', (_, mail) => {
  it('shows the code in the subject, the text and the HTML, zeros included', () => {
    const { subject, text, html } = mail('012345')
    for (const part of [subject, text, html]) expect(part).toContain('012345')
  })
  it('loads nothing from outside and has no link, so that nobody learns to click in such a mail', () =>
    expect(mail('012345').html).not.toMatch(/https?:|<img|<a |<script|<link/))
})

it('resetMail does not read like a mail about registering', () => {
  const { subject, text } = resetMail('012345')
  expect(subject).toBe('Mã đặt lại mật khẩu SCHINESE: 012345')
  expect(text).not.toMatch(/đăng ký|注册/)
})
