# Backend architecture

Nothing here is built yet. Decision record: [../decisions/0003-backend-stack.md](../decisions/0003-backend-stack.md). Behavior: [../specs/accounts-and-sync.md](../specs/accounts-and-sync.md). Order of work: [roadmap.md](roadmap.md).

## Layout

```
shared/                 Zod schemas, their types, and pure rules used by both sides (better())
server/
  prisma/schema.prisma  tables; migrations next to it
  src/
    main.ts             start, security headers, body limit
    app.module.ts
    config/             environment variables checked with Zod at startup
    common/             Zod pipe, error filter, session guard, CurrentUser decorator
    prisma/             PrismaService
    health/  auth/  users/  sync/     one folder per feature
  test/                 tests against a real PostgreSQL
```

The web app stays at the repository root. `server/` and `shared/` are npm workspaces with their own `package.json`. Look up the current documentation of NestJS and Prisma when setting them up: module format, configuration files and generator options change between major versions.

## Layers

| Layer | Does | Does not |
|---|---|---|
| Controller | route, validation, status code | contain rules, call Prisma |
| Service | rules, transactions | know about HTTP requests |
| `shared/` | contracts and pure functions | import from `server/`, `src/`, Node or the browser |

One module per feature. No repository layer over Prisma, no CQRS, no event bus unless a real need shows up.

## Validation and errors

- Every body, query and parameter passes a Zod schema from `shared/`, and unknown fields are dropped. Limits (text length, array size) belong in the schema.
- One error format: `{ "error": { "code": "email_taken", "message": "…", "fields": { "email": "…" } } }`. `code` is stable and the web app translates it; `message` is English, for developers.
- Unexpected errors return `internal_error` with a request id. Details go to the log only.

## Security

- Password: Argon2id with the current OWASP parameters. When the email is unknown, still verify against a dummy hash so timing reveals nothing.
- Session: 32 random bytes in the cookie, only their SHA-256 in the database. `HttpOnly`, `SameSite=Lax`, `Path=/`, `Secure` in production. Lasts 30 days, extended when used. A new session on every sign-in; changing the password ends all others.
- CSRF: `SameSite=Lax`, plus rejecting state-changing requests whose `Origin` is not ours or whose body is not JSON. `GET` never changes anything.
- Rate limits on register, sign-in and password endpoints, per IP and per account.
- Every query on user data filters by the user id from the session, never from the request. Someone else's record answers 404.
- Never log passwords, cookies, tokens or full request bodies.
- Secrets come from environment variables. `server/.env` stays out of git; `server/.env.example` lists the names with fake values.
- Premium, limits and roles are decided on the server. The checks in `src/store.tsx` are only a convenience.

## Development

- Vite forwards `/api` to `http://localhost:3000`, so browser and API share one origin and CORS stays off.
- PostgreSQL: a `docker-compose.yml` in `server/` if Docker is installed, otherwise a local installation. Separate databases for development and tests.
- **No console errors when signed out.** `GET /api/session` answers `200 { "user": null }`, not 401, because Chrome logs failed requests and the browser tests fail on any console error. Browser tests of the web app answer `/api/**` themselves in `tests/e2e/fixtures.ts`.

## Tests

- Vitest, as in the web app.
- Pure rules (merging, `better()`): unit tests, including "twice" and "in another order".
- Endpoints: over HTTP against a real test database, not a mocked Prisma. Each has at least: success, invalid input, signed out, another user's data.
- Root scripts `typecheck`, `lint`, `test` and `check` must include `server/` and `shared/`, so the automatic check covers them too. Tests that need a database run separately (`npm run test:api`).
