# Password reset

**Status:** milestone 1 (server) done, milestone 2 (web app) done

## Problem and goal

A learner who forgets the password and has not linked Google can never open the account again. With this feature the owner of the email address sets a new password and is signed in, with all progress still there. It is required before the app opens to the public ([../backend/roadmap.md](../backend/roadmap.md)).

## Behavior

**Main flow**

1. "Quên mật khẩu?" under the password field on `/login` opens `/reset-password`, with the email already typed there filled in.
2. The learner enters the email. The server sends a 6-digit code to it.
3. The next step asks for the code. The server checks it, and only a right code leads on.
4. The last step asks for the new password. The code is sent along and checked again.
5. The password is changed, **every** session of the account ends, and this browser is signed in with a new one. It continues to the page that was asked for before signing in, otherwise to `/`.

It is a code and not a link for the same reason as when registering: the owner of an address might click a link that a stranger caused.

**The code** is valid for 15 minutes, five guesses and one use. "Gửi lại mã" makes a new request, and the page then accepts only the newest code. Several requests for one account may wait side by side, so that a stranger who asks for a code does not cancel the owner's. A successful reset removes all of them, and so does changing the password on the profile page.

**Limits.** One account gets at most 5 codes in 24 hours, which allows 25 guesses among a million possible codes. Per network address: 20 requests an hour, and 50 checks and confirmations together in 15 minutes. A successful reset clears the limit of the account and its limit for failed sign-ins. Known weakness: a stranger can use up the 5 codes of somebody else. The owner can still sign in with the password or Google, and tries again a day later.

| Case | What happens |
|---|---|
| No account with this email | The page says so and links to `/register` (see decision 1) |
| Account that only uses Google | Works, and gives the account its first password. Google stays linked. This also helps somebody who lost the Google account |
| Google linked to the account | Stays linked. Whoever suspects a stranger checks it on the profile page |
| Wrong code, code too old or guessed too often | The same messages as when registering |
| Code becomes too old while the password is chosen | Back to the step for the code, which offers a new one; the typed password stays |
| New password too short | Refused before a guess is counted |
| Mail cannot be sent | Error, and no request is stored |
| Server cannot be reached | Error; what was typed stays |
| Reload while waiting for the code | The step for the code is still there, as phones often reload while somebody reads the mail. Neither code nor password is remembered |
| Two resets at once | One succeeds, the other gets `code_expired` |
| Account deleted meanwhile | `code_expired` |
| Already signed in | Possible, because changing the password needs the current one. The dialog on the profile page links here; the email is filled in and cannot be changed |

**Progress.** Nothing learned is touched. Other devices ask to sign in again and keep their unsent changes, as with every ended session. In a browser that still holds the data of another person, the rules of [accounts-and-sync.md](accounts-and-sync.md) apply.

**Phone and keyboard.** Enter submits each step. The code field offers the code from the mail where the system supports it, and the password field is marked as a new password, so that password managers save it.

## Out of scope

- Changing the email of an account.
- Accounts whose owner has lost the mailbox as well and has not linked Google. They cannot be recovered.
- A mail that tells the learner about a password changed on the profile page.
- A mail service for many recipients, which is a separate item in the roadmap. This feature uses the mail server that is set up today.

## Data

New table `password_resets`. The existing tables do not change, so old data needs no conversion, and nothing here syncs.

| Column | Meaning |
|---|---|
| `id` uuid, key | given to the browser that asked |
| `user_id` | `ON DELETE CASCADE`, index |
| `code_hash` | Argon2id, like the codes for registering |
| `attempts` smallint | counted before comparing |
| `expires_at` | 15 minutes after the request; expired rows are deleted with the next request, index |
| `created_at` | |

`registrations` is not reused: it belongs to an email without an account and must hold a password hash.

In the browser, `sessionStorage['clw:resetting']` holds `{ id, email }` from the step for the code on. It is removed after signing in.

## API

| Endpoint | Signed in | Purpose |
|---|---|---|
| `POST /api/auth/password/reset` | no | `email`: send a code, `201 { "id" }`; `404 no_account`, `503 mail_failed`, `429 too_many_requests` |
| `POST /api/auth/password/reset/check` | no | `id`, `code`: `204` when the code is right, which uses up no guess; otherwise the errors of the next line |
| `POST /api/auth/password/reset/confirm` | no | `id`, `code`, `password`: set the password and sign in, `200` with the same answer as signing in; `400 wrong_code`, `400 code_expired`, `429 too_many_requests` |

Confirming is one transaction: remove the requests of the account, store the new hash, end all sessions, start the new one. Codes and passwords never reach the log, except the code while developing without a mail server, as today.

## Interface

- Route `/reset-password`, without the sidebar, like `/login`. No menu entry. New page in `src/pages/`, listed in `tests/e2e/pages.spec.ts`.
- Reused: the layout and styles of `src/pages/SignIn.tsx`, `src/components/CodeInput.tsx`, `src/components/PasswordField.tsx`. `src/components/ConfirmEmail.tsx` stays as it is, because it signs in and resends through the endpoints for registering.
- The mail uses the layout of `server/src/auth/code-mail.ts` with other words.

New texts. Texts that exist already, such as "Mã xác nhận" and "Gửi lại mã", are reused.

| Vietnamese | Chinese |
|---|---|
| Quên mật khẩu? | 忘记密码？ |
| Đặt lại mật khẩu | 重置密码 |
| Nhập email của tài khoản. Chúng tôi sẽ gửi mã để bạn đặt mật khẩu mới. | 请输入账号邮箱，我们会发送验证码，供你设置新密码。 |
| Gửi mã | 发送验证码 |
| Chưa có tài khoản nào dùng email này. Hãy kiểm tra lại hoặc tạo tài khoản. | 没有使用此邮箱的账号，请检查邮箱或注册账号。 |
| Đổi mật khẩu xong, bạn sẽ bị đăng xuất trên các thiết bị khác. | 修改密码后，你在其他设备上会退出登录。 |
| Đổi mật khẩu và đăng nhập | 修改密码并登录 |
| Dùng email khác | 使用其他邮箱 |
| Quay lại đăng nhập | 返回登录 |

Mail:

| | Vietnamese | Chinese |
|---|---|---|
| Subject | Mã đặt lại mật khẩu SCHINESE: 123456 | |
| Title | Đặt lại mật khẩu | 重置密码 |
| Text | Nhập mã này ở trang đặt lại mật khẩu của SCHINESE: | 请在 SCHINESE 重置密码页面输入验证码 123456。 |
| Validity | Mã có hiệu lực trong 15 phút. | 验证码 15 分钟内有效。 |
| Warning | Nếu bạn không yêu cầu, hãy bỏ qua email này; mật khẩu của bạn không thay đổi. Đừng đưa mã cho ai. | 如果不是你本人操作，请忽略此邮件，你的密码不会改变。不要把验证码告诉任何人。 |

## Milestones

Each fits one chat and leaves the app working.

1. **Server.** Contracts in `shared/`, migration, both endpoints, the mail, API tests, `docs/backend/`.
   **Done when:**
   - The new password signs in; the old password and every earlier session do not.
   - Five wrong guesses, an old code and a used code are refused, also when many guesses arrive at once.
   - A code changes only the account it was sent for.
   - An account that only used Google gets a password and keeps Google.
   - A mail that cannot be sent leaves no request behind, and the database holds no readable code.
2. **Web app.** The page, the links on `/login` and in the password dialog, translation, browser tests, `docs/product.md`.
   **Done when:**
   - The whole way works in the browser in both languages, by keyboard and at 375px, also with a reload before entering the code.
   - Afterwards the learner is on the page that was asked for, and unsent progress in this browser has arrived.
   - Every case in the table above shows a message that says what to do next.
   - The owner has reset a password once with a real mail.

## Decisions

Approved by the owner on 2026-12-25.

1. **The page says when an email has no account.** It helps with typing mistakes, and registering already reveals the same with "Email này đã có tài khoản". Hiding it only here would protect nobody, and a failed mail could not be reported. Hiding it in both places would change registering and be a milestone of its own.
2. **A reset always signs out all other devices**, because the learner may be resetting the password to get rid of a stranger.
3. **Code and password are separate steps** (changed on 2026-12-26 after the owner tried the page): nobody should choose a password before knowing that the code is right.
