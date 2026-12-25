# Backend roadmap

One milestone per chat, in order. Each leaves the app working and ends with: `npm run check` and the browser tests pass, documents match, status below updated. Start with: "Do milestone N of docs/backend/roadmap.md".

| # | Milestone | Status |
|---|---|---|
| 1 | Server skeleton | done |
| 2 | Register and sign in | done |
| 2b | Sign in with Google | done |
| 2c | Confirm the email when registering | done |
| 3 | Profile and account | done |
| 4 | Sync | done |
| 5 | Erase, restore, first import | not started |
| 6 | Offline and trouble | not started |

## 1. Server skeleton

Done. npm workspaces `server/` and `shared/`; NestJS; checked configuration; Prisma with an empty first migration; error format; `GET /api/health`; Vite proxy for `/api`; root scripts `dev:server`, `test:api`; `check`, ESLint and `tests/unit/docs.test.ts` extended to the new folders; README explains the database setup.

**Done when**
- A fresh clone starts by following the README.
- `/api/health` answers through the Vite port, and reports an error when the database is stopped.
- A missing environment variable stops the start with its name in the message.
- The web app behaves the same with the server stopped.

## 2. Register and sign in

Done. `users`, `identities`, `sessions`; the four authentication endpoints; session guard; rate limits; `Origin` check; pages `/login` and `/register`; account menu. `password_hash` may be empty and `identities` was created here already, so that Google needed no change to existing accounts.

**Done when**
- Register, reload, sign out and sign in work in the browser, in both languages.
- Unknown email and wrong password give identical answers.
- A session ends at once after signing out, also when the old cookie is sent again.
- The database holds no readable password or token.
- Local progress is untouched by signing in or out (sync does not exist yet).

## 2b. Sign in with Google

Done. Built with `openid-client`, against a fake provider in `server/test/fake-google.ts`. An account without a password has to set one before it can unlink Google (milestone 3). README.md explains the settings.

Read "Sign in with Google" in [../specs/accounts-and-sync.md](../specs/accounts-and-sync.md) and in [architecture.md](architecture.md) first. The owner creates an OAuth client in the Google Cloud console and puts its id and secret into `server/.env`; never ask for them in the chat. Everything except the last check can be built and tested without them, against a fake provider.

**Done when**
- A new learner signs in with Google and gets an account; signing in again opens the same one, also after changing the email at Google.
- An email that already belongs to a password account opens that account and links it; one email is one account.
- Linking and unlinking work from the profile page, and the last way to sign in cannot be removed.
- A wrong or repeated `state`, a wrong `nonce`, an expired token, an unverified email and "cancel" at Google all end on the sign-in page with a clear message and no session.
- Without the two settings the server starts and the button is not shown.
- The owner has signed in once with a real Google account.

## 2c. Confirm the email when registering

Done. Added by the owner after 2b, because Google now opens an existing account by its email. `registrations` holds requests until the code comes back; `server/src/auth/mailer.ts` sends it through any SMTP server, `server/src/auth/code-mail.ts` is the text and layout.

**Done when**
- No account exists before the right code was entered; five wrong guesses, an old code and a used one are refused.
- A stranger who registers an address first gets nothing, and does not hinder its owner.
- Without a mail server the code appears in the server window while developing; production does not start.
- The owner has received a real mail.

## 3. Profile and account

Done. `/api/me` endpoints in `server/src/users/`; the profile page works with the account; change password; sign out everywhere; delete account. An account without a password confirms setting one, or deleting the account, by signing in with Google again. No migration was needed: a session younger than 10 minutes is the recent sign-in.

Name and picture belong to the account and are remembered in `clw:account`. `State.profile` is only what a browser had before; `shownProfile()` in `src/store.tsx` shows it until a profile is saved in the account. Milestone 4 decides what becomes of it.

**Done when**
- A changed name shows in a second browser after a reload.
- Changing the password signs out the other browser and not this one.
- Deleting the account removes every row of that user.

## 4. Sync

Done. Merge rules in `shared/src/sync.ts`, the endpoint in `server/src/sync/`, finding and applying changes in `src/sync.ts`, when to sync in `src/store.tsx`. `State.profile` is synced like everything else and works offline.

Left for later on purpose:
- "Erase" empties only the browser, and a backup is added to the account instead of replacing it. The interface says so; milestone 5 makes both apply to the account.
- The server already refuses an old `epoch`, but nothing raises it, and the web app does not handle `stale_epoch` yet (milestone 5).
- After a failed sync the app waits for the next change, reload or reconnection; there is no retry by itself and no sync state on the screen (milestone 6).

**Done when**
- Acceptance points 1–4 of the spec pass, with two browser contexts in Playwright.
- Merge tests cover every field: twice the same, both orders.
- Two simultaneous syncs of one user lose nothing.

## 5. Erase, restore, first import

Large data is already sent in parts, and switching accounts keeps unsent changes under `clw:unsent:<user id>`; clearing on sign-out has to remove or replace that.

`epoch`; erase and restore while signed in; importing large local data in parts; clearing on sign-out; switching accounts.

**Done when**
- Acceptance point 5 passes.
- Erasing on A empties B, even if B was offline with pending changes.
- A year of daily practice imports without error.

## 6. Offline and trouble

Sync state on the profile page; retry with growing pauses; expired session; server errors; full `localStorage`.

**Done when**
- Acceptance points 4 and 6 pass.
- Stopping the server in the middle of practice disturbs nothing, and the changes arrive after it returns.

## Later, each with its own spec first

1. **Before opening to the public:** Google's consent screen set to production with a privacy page, password reset, a mail service made for many recipients instead of a private mailbox, privacy text, backups with a tested restore, deployment, monitoring. Delete the accounts from before email confirmation existed; the spec says why.
2. Limits on the server: 50 words and 3 videos on the free plan. Decide first what happens to accounts already above the limit.
3. A real leaderboard. Practice time comes from the client and can be faked, so decide on limits, and ask learners before showing their names.
4. Payments: Premium changes only after a verified notification from the payment provider.
5. AI features: keys stay on the server, with a cost limit per user.
6. Sign in with Facebook, only if learners ask for it. It needs a Meta app, probably with a review, and may deliver no email. `identities` already has room for it.
