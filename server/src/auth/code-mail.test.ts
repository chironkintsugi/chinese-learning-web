import { expect, it } from 'vitest'
import { codeMail } from './code-mail.js'

it('shows the code in the subject, the text and the HTML, zeros included', () => {
  const { subject, text, html } = codeMail('012345')
  for (const part of [subject, text, html]) expect(part).toContain('012345')
})

it('loads nothing from outside and has no link, so that nobody learns to click in such a mail', () =>
  expect(codeMail('012345').html).not.toMatch(/https?:|<img|<a |<script|<link/))
