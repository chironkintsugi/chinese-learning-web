# SCHINESE: Chinese learning app for Vietnamese speakers

React 19, Vite, TypeScript, plain CSS. A NestJS and PostgreSQL backend is growing in `server/`, one milestone at a time (`docs/backend/roadmap.md`). It holds accounts and synced learning data; the web app works on `localStorage` and syncs in the background.

## Language

- Talk to the user in Vietnamese.
- Everything that reaches GitHub is in English: names in the code, ids, web addresses and their parameters, API paths, comments, commit messages, documents, tests.
- Text in the interface is Vietnamese, with a Chinese translation in `src/i18n/zh.ts`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | dev server on port 5173 |
| `npm test` | unit tests, content and translation checks (seconds) |
| `npm run dev:server` | API on port 3000, reachable through the web app at `/api`; needs `server/.env` |
| `npm run test:api` | API tests over HTTP against the test database |
| `npm run test:e2e` | browser tests in the installed Chrome, on their own port (all of them: more than 10 minutes, so only before a merge) |
| `npx playwright test vocab` | browser tests of one file |
| `npm run check` | types, lint, unit tests, build; needs no database |

The user may have a dev server open. Never stop a process you did not start; if port 5173 is taken, use another one.

## Map

- `src/App.tsx` routes · `src/pages/` one file per page · `src/components/` shared parts
- `src/account.tsx` who is signed in · `src/api.ts` requests to the server
- `src/store.tsx` all saved state and the functions that change it · `src/sync.ts` what is sent to and taken from the account
- `src/admin/` admin area, fetched only when somebody opens it
- `src/theme.css` color tokens for 10 themes
- `src/i18n/` translation built into the JSX runtime
- `src/lessons.ts`, `src/transcripts.ts`, `src/vocab-data.ts`, `src/vocab/`, `src/scenarios.ts` learning content
- `shared/src/` contracts (Zod) and pure rules used by both sides · `server/src/` the API
- `tests/unit/`, `tests/e2e/`, `server/test/`

## Always true

1. **Reuse.** Look in `src/components/` and `docs/design-system.md` before writing a component or class. Follow a similar page.
2. **Colors come from tokens** in `src/theme.css`, so that all 10 themes work.
3. **Every new Vietnamese string gets a line in `src/i18n/zh.ts`.** Word meanings and user content get `translate="no"` instead.
4. **Saved data survives updates.** Never rename or reorder ids of lessons, words, scenarios or games. Old saves and backups must still load.
5. **Be honest in the interface.** Sample data and unfinished features say so.
6. **Small changes.** Do only what was asked, no new dependency without asking, no reformatting of untouched lines. Match the surrounding style: no semicolons, single quotes, comments only for what the code cannot say.

## Done means

- `npm run check` passes. Types, lint and unit tests also run automatically when you finish.
- Interface or behavior changes: the matching browser tests pass, and you looked at the page yourself (the `verify` skill explains how).
- The whole `npm run test:e2e` runs once, right before a branch is merged into `main`, not after every change. Run nothing heavy next to it. If something is changed because of it, repeat the tests of that part.
- Server changes: `npm run test:api` passes.
- New behavior has a test. A new route is listed in `tests/e2e/pages.spec.ts`.
- Documents that the change makes wrong are corrected.
- You report what you did not or could not check.

Commit only when asked. The user pushes to GitHub.

## Read when needed

| Before | Read |
|---|---|
| finding your way in unfamiliar code | `docs/architecture.md` |
| building or changing interface | `docs/design-system.md` |
| asking what a feature does, or what is real and what is sample | `docs/product.md` |
| changing translation, themes or the stack | `docs/decisions/` |
| any backend work | `docs/backend/roadmap.md`, then the documents it names |
| planning a large feature | `docs/specs/_template.md` |
