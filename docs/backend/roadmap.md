# Backend roadmap

One milestone per chat, in order. Each leaves the app working and ends with: `npm run check` and the browser tests pass, documents match, status below updated. Start with: "Do milestone N of docs/backend/roadmap.md".

| # | Milestone | Status |
|---|---|---|
| 1 | Server skeleton | not started |
| 2 | Register and sign in | not started |
| 3 | Profile and account | not started |
| 4 | Sync | not started |
| 5 | Erase, restore, first import | not started |
| 6 | Offline and trouble | not started |

## 1. Server skeleton

npm workspaces `server/` and `shared/`; NestJS; checked configuration; Prisma with an empty first migration; error format; `GET /api/health`; Vite proxy for `/api`; root scripts `dev:server`, `test:api`; `check`, ESLint and `tests/unit/docs.test.ts` extended to the new folders; README explains the database setup.

First check whether Docker is available on this machine. If not, use a local PostgreSQL and ask the owner to install it. Try early that both the server and Vite can import `shared/`: this is the part most likely to cause trouble.

**Done when**
- A fresh clone starts by following the README.
- `/api/health` answers through the Vite port, and reports an error when the database is stopped.
- A missing environment variable stops the start with its name in the message.
- The web app behaves the same with the server stopped.

## 2. Register and sign in

`users`, `sessions`; the four authentication endpoints; session guard; rate limits; `Origin` check; pages `/dang-nhap` and `/dang-ky`; account menu.

**Done when**
- Register, reload, sign out and sign in work in the browser, in both languages.
- Unknown email and wrong password give identical answers.
- A session ends at once after signing out, also when the old cookie is sent again.
- The database holds no readable password or token.
- Local progress is untouched by signing in or out (sync does not exist yet).

## 3. Profile and account

`/api/me` endpoints; the profile page works with the account; change password; sign out everywhere; delete account.

**Done when**
- A changed name shows in a second browser after a reload.
- Changing the password signs out the other browser and not this one.
- Deleting the account removes every row of that user.

## 4. Sync

Read [../specs/accounts-and-sync.md](../specs/accounts-and-sync.md) in full first. Start in a chat of its own with the merge rules and their tests in `shared/`, then the endpoint, then `src/sync.ts` (planned). Adds `reviewedAt` and `updatedAt` to saved data; old data and old backups must still load.

**Done when**
- Acceptance points 1–4 of the spec pass, with two browser contexts in Playwright.
- Merge tests cover every field: twice the same, both orders.
- Two simultaneous syncs of one user lose nothing.

## 5. Erase, restore, first import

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

1. **Before opening to the public:** email confirmation and password reset (needs a mail service), privacy text, backups with a tested restore, deployment, monitoring.
2. Limits on the server: 50 words and 3 videos on the free plan. Decide first what happens to accounts already above the limit.
3. A real leaderboard. Practice time comes from the client and can be faked, so decide on limits, and ask learners before showing their names.
4. Payments: Premium changes only after a verified notification from the payment provider.
5. AI features: keys stay on the server, with a cost limit per user.
