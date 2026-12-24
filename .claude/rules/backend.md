---
paths:
  - "server/**"
  - "shared/**"
---

# Backend

Read `docs/backend/architecture.md` first, plus `docs/backend/data-model.md` for tables and `docs/backend/api.md` for endpoints.

- Work on one milestone of `docs/backend/roadmap.md` at a time and update its status.
- The Zod schema in `shared/` comes first; server and web app take their types from it.
- Controllers validate and call a service; services hold the rules; only services use Prisma.
- Every query on user data filters by the user id from the session. Test it with a second user.
- Never trust `premiumUntil`, a user id or a time in the future from the client.
- Several writes that belong together run in one transaction. Sync locks the user row first.
- Schema changes go through a committed Prisma migration. Never edit a merged one, never reset a database without asking.
- Never log or return passwords, hashes, cookies or tokens. Never read or commit `.env`; add new names to `.env.example`.
- Imports: `.js` endings in `server/`, `.ts` endings and erasable syntax only in `shared/`.
- Test against a real PostgreSQL test database, not a mocked Prisma.
- `shared/` imports nothing from `server/`, `src/`, Node or the browser.
