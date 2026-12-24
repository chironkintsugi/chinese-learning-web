# Backend architecture

Built so far: the skeleton with configuration, error format and health check; [roadmap.md](roadmap.md) shows the rest. Decision record: [../decisions/0003-backend-stack.md](../decisions/0003-backend-stack.md). Behavior: [../specs/accounts-and-sync.md](../specs/accounts-and-sync.md). Order of work: [roadmap.md](roadmap.md).

## Layout

```
shared/                 Zod schemas, their types, and pure rules used by both sides (better())
server/
  prisma/schema.prisma  tables; migrations next to it
  src/
    main.ts             reads the configuration and listens
    app.ts              builds the app: prefix, security headers, body limit, error filter; shared with the tests
    app.module.ts
    config/             environment variables checked with Zod at startup
    common/             AppError and the error filter; later the session guard and CurrentUser decorator
    prisma/             PrismaService
    health/  auth/  users/  sync/     one folder per feature
  test/                 tests against a real PostgreSQL
  scripts/setup-db.mjs  creates the databases and server/.env
```

The web app stays at the repository root. `server/` and `shared/` are npm workspaces with their own `package.json`.

- NestJS 12, ES modules, compiled by SWC. Relative imports in `server/` end in `.js`.
- `shared/` has no build step: Vite and Node (22.18+, which strips types) read the TypeScript directly. Relative imports there end in `.ts`, and only erasable syntax is allowed: no enums, namespaces or decorators.
- Prisma 7. Its client is generated into `server/src/generated/` on `npm install` and is not in git; after changing the schema run `npx prisma generate` in `server/`. The documentation of Prisma 8 describes a different API.
- A service that is injected must be imported as a value, not with `import type`, or Nest cannot find it.

## Layers

| Layer | Does | Does not |
|---|---|---|
| Controller | route, validation, status code | contain rules, call Prisma |
| Service | rules, transactions | know about HTTP requests |
| `shared/` | contracts and pure functions | import from `server/`, `src/`, Node or the browser |

One module per feature. No repository layer over Prisma, no CQRS, no event bus unless a real need shows up.

## Validation and errors

- Every body, query and parameter passes a Zod schema from `shared/`, and unknown fields are dropped. NestJS 12 has `StandardSchemaValidationPipe` for this; use it instead of writing one. Limits (text length, array size) belong in the schema.
- One error format: `{ "error": { "code": "email_taken", "message": "…", "fields": { "email": "…" } } }`. `code` is stable and the web app translates it; `message` is English, for developers.
- Services throw `AppError` (`server/src/common/app-error.ts`) for expected failures; the filter does the rest.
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

- Vite forwards `/api` to `http://127.0.0.1:3000`, so browser and API share one origin and CORS stays off.
- PostgreSQL is a local installation. `npm run db:setup` creates a user, separate databases for development and tests, and `server/.env`. The owner runs it, because it asks for the administrator password.
- Create a migration with `npx prisma migrate dev --name <what>` in `server/`, apply existing ones with `npm run db:migrate`.
- The server also starts while the database is down; `GET /api/health` then answers `503 database_unavailable`.
- **No console errors when signed out.** `GET /api/session` answers `200 { "user": null }`, not 401, because Chrome logs failed requests and the browser tests fail on any console error. Browser tests of the web app answer `/api/**` themselves in `tests/e2e/fixtures.ts`.

## Tests

- Vitest, as in the web app. Pure functions have a `*.test.ts` next to them in `server/src/` or `shared/src/` and run with `npm test`; HTTP tests are in `server/test/` and run with `npm run test:api`.
- Pure rules (merging, `better()`): unit tests, including "twice" and "in another order".
- Endpoints: over HTTP against a real test database, not a mocked Prisma. Each has at least: success, invalid input, signed out, another user's data.
- `startApp()` in `server/test/app.ts` starts the real app on a free port. The tests refuse a database whose name does not end in `_test`.
- The root scripts `typecheck`, `lint`, `test` and `check` cover `server/` and `shared/` and need no database.
