type Words = { title: string; intro: string; valid: string; ignore: string }

/** The mail that confirms the address of a new account. */
export function codeMail(code: string) {
  const vi = {
    title: 'Xác nhận email của bạn',
    intro: 'Nhập mã này ở trang đăng ký để hoàn tất tài khoản SCHINESE:',
    valid: 'Mã có hiệu lực trong 15 phút.',
    ignore: 'Nếu bạn không đăng ký SCHINESE, hãy bỏ qua email này và đừng đưa mã cho ai.',
  }
  const zh = {
    title: '验证你的邮箱',
    intro: `请在注册页面输入验证码 ${code}，完成 SCHINESE 账号注册。`,
    valid: '验证码 15 分钟内有效。',
    ignore: '如果你没有注册 SCHINESE，请忽略此邮件，不要把验证码告诉任何人。',
  }
  return layout(`Mã xác nhận SCHINESE: ${code}`, code, vi, zh)
}

/** The mail for somebody who forgot the password. */
export function resetMail(code: string) {
  const vi = {
    title: 'Đặt lại mật khẩu',
    intro: 'Nhập mã này ở trang đặt lại mật khẩu của SCHINESE:',
    valid: 'Mã có hiệu lực trong 15 phút.',
    ignore: 'Nếu bạn không yêu cầu, hãy bỏ qua email này; mật khẩu của bạn không thay đổi. Đừng đưa mã cho ai.',
  }
  const zh = {
    title: '重置密码',
    intro: `请在 SCHINESE 重置密码页面输入验证码 ${code}。`,
    valid: '验证码 15 分钟内有效。',
    ignore: '如果不是你本人操作，请忽略此邮件，你的密码不会改变。不要把验证码告诉任何人。',
  }
  return layout(`Mã đặt lại mật khẩu SCHINESE: ${code}`, code, vi, zh)
}

/**
 * Mail programs ignore style sheets and many block pictures, so the layout is a table with inline styles and the logo
 * is text. The plain text says the same for programs that show no HTML.
 */
function layout(subject: string, code: string, vi: Words, zh: Words) {
  const p = (text: string, style: string, lang = 'vi') => `<p lang="${lang}" style="margin:0;${style}">${text}</p>`
  const small = 'font-size:13px;line-height:20px;color:#6b6b6b;'
  return {
    subject,
    text: [vi.title, '', vi.intro, code, '', vi.valid, vi.ignore, '', '---', '', zh.title, zh.intro, zh.valid, zh.ignore].join('\n'),
    html: `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${vi.title}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;">
<div style="display:none;max-height:0;overflow:hidden;">${vi.valid}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<tr><td style="padding:24px 32px;border-bottom:1px solid #e4e4e7;font-size:16px;font-weight:700;letter-spacing:1px;color:#171717;">SCHINESE</td></tr>
<tr><td style="padding:32px;">
<h1 style="margin:0 0 12px;font-size:22px;line-height:30px;font-weight:700;color:#171717;">${vi.title}</h1>
${p(vi.intro, 'font-size:15px;line-height:24px;color:#3f3f46;')}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;">
<tr><td align="center" style="padding:20px 8px;background:#f4f4f5;border-radius:8px;font-family:Consolas,Menlo,monospace;font-size:34px;line-height:40px;font-weight:700;letter-spacing:8px;color:#171717;">${code}</td></tr>
</table>
${p(vi.valid, small)}
${p(vi.ignore, `${small}padding-top:4px;`)}
</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #e4e4e7;">
${p(zh.intro, small, 'zh-CN')}
${p(`${zh.valid}${zh.ignore}`, `${small}padding-top:4px;`, 'zh-CN')}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`,
  }
}
