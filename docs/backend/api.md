# API

Conventions and the planned endpoints. The exact shapes live in `shared/`.

## Conventions

- Base path `/api`, JSON only, camelCase. Errors as described in [architecture.md](architecture.md).
- Every request except `GET` needs an `Origin` header of the same host (`403 forbidden`), and JSON if it has a body (`415 unsupported_type`).
- Signed-in state comes from the session cookie. No user id in paths; the current user is `me`.
- `200` with a body, `201` created, `204` nothing to return, `400` invalid input, `401` no session, `403` from another site, `404` missing or not yours, `409` conflict, `429` too many requests.
- Timestamps are ISO 8601 in UTC; practice days are `yyyy-mm-dd`.
- Lists that can grow use `?limit=&cursor=` and return `{ "items": [], "nextCursor": null }`.
- Only add optional fields to existing responses. People keep old tabs open, so a removed or renamed field needs a transition.

## Endpoints

| Milestone | Endpoint | Signed in | Purpose |
|---|---|---|---|
| 1 | `GET /api/health` | no | `{ "ok": true }` when the database answers |
| 2 | `POST /api/auth/register` | no | create an account and sign in; `409 email_taken` |
| 2 | `POST /api/auth/login` | no | sign in; `401 invalid_credentials` |
| 2 | `POST /api/auth/logout` | no | end this session; also `204` without one |
| 2 | `GET /api/session` | no | `{ "user": … }` or `{ "user": null }`, always `200`; from 2b also which providers are set up |
| 2b | `GET /api/auth/google` | no | send the browser to Google; `?link=1` links to the current account and needs a session |
| 2b | `GET /api/auth/google/callback` | no | Google sends the browser back here; ends with a redirect into the app |
| 2b | `DELETE /api/me/identities/google` | yes | unlink; `409 last_sign_in_method` |
| 3 | `PATCH /api/me` | yes | first name, last name, picture |
| 3 | `POST /api/me/password` | yes | needs the current password, or a recent Google sign-in if there is none; ends other sessions |
| 3 | `POST /api/me/logout-all` | yes | end every session |
| 3 | `DELETE /api/me` | yes | delete the account; needs the password, or a recent Google sign-in if there is none |
| 4 | `POST /api/sync` | yes | send and receive changes |
| 5 | `DELETE /api/me/data` | yes | erase progress, raise `epoch` |

After milestone 4 the client changes the profile through sync, so it also works offline; `PATCH /api/me` remains and writes the same fields.

Later: email confirmation, password reset, `GET /api/leaderboard`, payments, AI features.
