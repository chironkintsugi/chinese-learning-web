# 0003: Backend stack

**Status:** accepted

## Decision

- **NestJS and PostgreSQL**, in `server/` of this repository, chosen by the owner. **Prisma 7** for schema, migrations and queries. Prisma 8 became stable on 2026-12-22 with a new API and new packages; it was two days old when the server was started. Prisma 7 receives fixes for 18 months after that date, so plan the move for 2027.
- **Zod schemas in `shared/`** describe every request and response. The server validates with them, the web app takes its types from them.
- **Sessions in the database, sent as an HttpOnly cookie.** Not JWT in `localStorage`: any injected script could read it, and it cannot be revoked. Passwords are hashed with Argon2id.
- **Google sign-in, no Facebook for now**, and one email is one account: Google opens and links an existing account with the same verified email. Changed by the owner after milestone 2b; at first such a sign-in was refused, because our own emails were not confirmed. Registering now needs a code from the email, sent over SMTP with `nodemailer`.
- **Using the app needs an account.** Changed by the owner after milestone 2; at first the app was to work signed out too. A signed-in learner can still practice while offline. `useStore()` keeps its functions; syncing happens behind it.
- **State sync with merge rules per field**, not one JSON blob per user, which would lose data whenever two devices are used.

## Consequences

- One pull request can change the contract, the server and the web app together.
- The web app and `/api` must share an origin (Vite proxy in development, reverse proxy in production). Otherwise the cookie and CSRF design needs a review.
- Everything that works offline today must keep a local version.
