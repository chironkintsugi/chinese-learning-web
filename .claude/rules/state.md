---
paths:
  - "src/store.tsx"
  - "src/srs.ts"
  - "src/custom.ts"
  - "src/theme.ts"
---

# Saved data

People have months of progress in `localStorage`. An update must never lose it.

- A new field needs a type in `State` and a default in `EMPTY`. `clean()` then gives old data the default.
- `clean()` checks only the outer type. A new property inside a list, card or video is missing in old data, so read it as optional.
- Never change the meaning or type of an existing field. Add a new field, or convert old data in `clean()` with a test.
- Never change the key `chinese-learning-web:v1`.
- Ids are English and permanent. `docs/architecture.md` lists what they are built from. The old Vietnamese ids in `src/renamed-ids.ts` must stay, or old saves lose progress.
- Update with `change((s) => …)` from the previous state, without mutating. It also notes what has to be synced. Set `updatedAt` on things that can be edited.
- Days come from `dayKey()`: local dates, not UTC.
- Deleting something also removes what depends on it, as `removeVideo` does with scores and favorites.
- A new field needs a merge rule in `docs/specs/accounts-and-sync.md`, a row in `shared/src/sync.ts`, a table in `server/src/sync/tables.ts`, and reading and writing in `src/sync.ts`.
- Backups contain the whole state; test that an old backup still loads.
