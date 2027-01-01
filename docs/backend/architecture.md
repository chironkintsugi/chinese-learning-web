# Backend architecture

Built so far: the skeleton, accounts with email and password or Google, their profile, sync, and the admin area with roles, team, log, topics, classifier, the writing and publishing of articles and lessons, uploads of many articles, fetching pages for them, and Claude for topics and draft translations; [roadmap.md](roadmap.md) shows the rest. Decision record: [../decisions/0003-backend-stack.md](../decisions/0003-backend-stack.md). Behavior: [../specs/accounts-and-sync.md](../specs/accounts-and-sync.md). Order of work: [roadmap.md](roadmap.md).

## Layout

```
shared/                 Zod schemas, their types, and pure rules used by both sides (better())
server/
  prisma/schema.prisma  tables; migrations next to it
  src/
    main.ts             reads the configuration and listens
    app.ts              builds the app: prefix, security headers, Origin check, body limit, validation, error filter; shared with the tests
    app.module.ts
    config/             environment variables checked with Zod at startup
    common/             AppError, error filter, Origin check, rate limit
    prisma/             PrismaService
    auth/               accounts, sessions and Google; SessionGuard and CurrentUser for every signed-in route
    users/              /api/me: profile, password, sign out everywhere, erase, delete
    sync/               POST /api/sync; tables.ts maps the rows of the protocol to the tables
    admin/              /api/admin: who may do what (staff.guard.ts), team, log, topics, classifier, articles and their uploads, lessons, AI (claude.ts asks, ai.service.ts keeps the budget)
    library/            /api/lessons, /api/articles: what learners get of the published lessons and articles
    health/             one folder per feature
  test/                 tests against a real PostgreSQL
  scripts/setup-db.mjs  creates the databases and server/.env
  scripts/make-admin.mjs  makes an existing account an admin; the way to the first one
  scripts/measure-ai.mjs  how often Claude finds the right topic, and what that costs; real requests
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
- Confirmation codes: 6 random digits, stored as an Argon2id hash like passwords; guesses are counted in the database before comparing. Only while developing without a mail server does the code appear in the server window.
- **Resetting the password** proves who is there with a code sent to the email instead of the old password. Setting a password, in either way, removes all waiting codes. The transaction locks the user row first, so that of two resets at once only one succeeds.
- Session: 32 random bytes in the cookie, only their SHA-256 in the database. `HttpOnly`, `SameSite=Lax`, `Path=/`, `Secure` in production. Lasts 30 days, extended when used. A new session on every sign-in; changing the password ends all others, and resetting it ends all.
- CSRF: `SameSite=Lax`, plus rejecting state-changing requests whose `Origin` is not ours or whose body is not JSON. `GET` never changes anything, except the Google callback below.
- **Proving who is there.** Changing the password and deleting the account need the current password, so that an open browser is not enough. An account without one goes through Google again (`?confirm=`), which starts a new session; `AuthService.prove()` accepts a session younger than 10 minutes. It also counts wrong guesses, so that all places that ask for the current password share one limit.
- **Roles.** `users.role` is read from the database for every request, never kept in the session, so that taking it away counts at once. Every controller under `/api/admin` carries `@Staff('editor')` or `@Staff('admin')`; for everybody else its routes do not exist. `server/test/admin.test.ts` finds the routes by itself and fails for one that is not in its table.
- **Sensitive changes by staff**, such as roles, sit behind `ConfirmedGuard`: the password was typed in this session within the last 10 minutes (`sessions.confirmed_at`). A sign-in with Google does not count here. What was done is written by `AuditService.write()` in the transaction of the change.
- **Google**: OpenID Connect, authorization code flow with PKCE, run entirely by the server with `openid-client` (`server/src/auth/google-client.ts`); no Google script in the page. The library checks the signature of the ID token only after `enableNonRepudiationChecks`. `state`, `nonce` and the PKCE verifier live in a cookie that is `HttpOnly`, valid for 10 minutes and used once. Check the ID token's signature, `iss`, `aud`, `exp` and `nonce`. Ask only for `openid email profile`, and store no Google token. After the callback redirect only to fixed pages of the app.
- The callback is the one `GET` that changes something; `state` protects it. The session cookie has to stay `SameSite=Lax`: with `Strict` linking would fail, because the browser arrives from Google.
- The `Origin` check compares with the `Host` header, so every proxy in front of the server must pass on the original `Host`. `vite.config.ts` does.
- Rate limits on register, sign-in, reset and password endpoints, per IP and per account, with `RateLimit` in `server/src/common/rate-limit.ts`. It counts in memory: with several server processes it has to move to a shared store. The address comes from `X-Forwarded-For` only if the proxy runs on the same computer; for any other setup change `trust proxy` in `server/src/app.ts`, or all visitors share one limit. In development they do.
- Every query on user data filters by the user id from the session, never from the request. Someone else's record answers 404. Only `/api/admin` reaches other accounts.
- Never log passwords, cookies, tokens or full request bodies.
- Secrets come from environment variables. `server/.env` stays out of git; `server/.env.example` lists the names with fake values.
- Requests to addresses that people type go through `PageFetcher` in `server/src/admin/page-fetcher.ts` and nothing else. It refuses everything that is not on the public internet (`server/src/common/public-address.ts`), also after redirects and for names that stand for local addresses, and connects to exactly the address it has checked.
- Claude is asked through `AiService` in `server/src/admin/ai.service.ts` and nothing else, because it keeps the budget. What is asked stands in `server/src/admin/questions.ts`: the text goes out as data in JSON, apart from the instructions, and nothing about learners or staff goes with it. The answer has to fit a schema that allows only topics in use or one line of text.
- Premium, limits and roles are decided on the server. The checks in `src/store.tsx` are only a convenience.

## Development

- Vite forwards `/api` to `http://127.0.0.1:3000`, so browser and API share one origin and CORS stays off.
- Google settings: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `PUBLIC_URL`, all optional together. The address registered at Google is `<PUBLIC_URL>/api/auth/google/callback`, in development `http://localhost:5173/api/auth/google/callback`, so the web app must run on that port.
- Mail settings: `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD` together, `SMTP_PORT` (465) and `MAIL_FROM` (the user) optional. Production needs them.
- AI settings: `ANTHROPIC_API_KEY`, optional. Without it `GET /api/admin/ai` says so, and the web app shows nothing about AI.
- PostgreSQL is a local installation. `npm run db:setup` creates a user, separate databases for development and tests, and `server/.env`. The owner runs it, because it asks for the administrator password.
- Create a migration with `npx prisma migrate dev --name <what>` in `server/`, apply existing ones with `npm run db:migrate`.
- The server also starts while the database is down; `GET /api/health` then answers `503 database_unavailable`.
- **No console errors when signed out.** `GET /api/session` answers `200 { "user": null }`, not 401, because Chrome logs failed requests and the browser tests fail on any console error. The web app asks when `clw:account` remembers a sign-in (in `src/store.tsx`), and on `/login` and `/register`, which show the Google button only if the server offers it and are where the way through Google ends. The start page never asks, so it stays quiet while the server is stopped. Browser tests of the web app answer `/api/**` themselves in `tests/e2e/fixtures.ts`.

## Tests

- Vitest, as in the web app. Pure functions have a `*.test.ts` next to them in `server/src/` or `shared/src/` and run with `npm test`; HTTP tests are in `server/test/` and run with `npm run test:api`.
- Pure rules (merging, `better()`): unit tests, including "twice" and "in another order".
- Endpoints: over HTTP against a real test database, not a mocked Prisma. Each has at least: success, invalid input, signed out, another user's data. Google is replaced by a small fake provider that signs its own tokens; tests never contact Google. In the same way `server/test/fake-claude.ts` takes the place of the Claude API.
- `startApp()` in `server/test/app.ts` starts the real app on a free port. The tests refuse a database whose name does not end in `_test`.
- The root scripts `typecheck`, `lint`, `test` and `check` cover `server/` and `shared/` and need no database.
