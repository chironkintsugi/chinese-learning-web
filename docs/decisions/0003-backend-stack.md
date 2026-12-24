# 0003: Backend stack

**Status:** accepted; nothing is built yet

## Decision

- **NestJS and PostgreSQL**, in `server/` of this repository, chosen by the owner. **Prisma** for schema, migrations and queries.
- **Zod schemas in `shared/`** describe every request and response. The server validates with them, the web app takes its types from them.
- **Sessions in the database, sent as an HttpOnly cookie.** Not JWT in `localStorage`: any injected script could read it, and it cannot be revoked. Passwords are hashed with Argon2id.
- **The app keeps working signed out.** `useStore()` keeps its functions; syncing happens behind it.
- **State sync with merge rules per field**, not one JSON blob per user, which would lose data whenever two devices are used.

## Consequences

- One pull request can change the contract, the server and the web app together.
- The web app and `/api` must share an origin (Vite proxy in development, reverse proxy in production). Otherwise the cookie and CSRF design needs a review.
- Everything that works offline today must keep a local version.
