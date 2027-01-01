# API

Conventions and the planned endpoints. The exact shapes live in `shared/`.

## Conventions

- Base path `/api`, JSON only, camelCase. Errors as described in [architecture.md](architecture.md).
- Every request except `GET` needs an `Origin` header of the same host (`403 forbidden`), and JSON if it has a body (`415 unsupported_type`).
- Signed-in state comes from the session cookie. No user id in paths; the current user is `me`. Only under `/api/admin` an `:id` names somebody else.
- `200` with a body, `201` created, `204` nothing to return, `400` invalid input, `401` no session, `403` from another site or not confirmed, `404` missing or not yours, `409` conflict, `429` too many requests.
- Timestamps are ISO 8601 in UTC; practice days are `yyyy-mm-dd`.
- Lists that can grow use `?limit=&cursor=` and return `{ "items": [], "nextCursor": null }`.
- Only add optional fields to existing responses. People keep old tabs open, so a removed or renamed field needs a transition.

## Endpoints

| Milestone | Endpoint | Signed in | Purpose |
|---|---|---|---|
| 1 | `GET /api/health` | no | `{ "ok": true }` when the database answers |
| 2 | `POST /api/auth/register` | no | send a code to the email, answers `{ "id" }`; `409 email_taken`, `503 mail_failed` |
| 2c | `POST /api/auth/register/resend` | no | `id`: send a new code, `204`; the old one stops working; `404 registration_over` after 24 hours |
| 2c | `POST /api/auth/register/confirm` | no | `id` and code: create the account and sign in; `400 wrong_code`, `400 code_expired`, `409 email_taken` |
| 2 | `POST /api/auth/login` | no | sign in; `401 invalid_credentials` |
| 2 | `POST /api/auth/logout` | no | end this session; also `204` without one |
| 2 | `GET /api/session` | no | `{ "user": … }` or `{ "user": null }`, always `200`; `providers` lists the outside sign-ins that are set up, `signIn` how this account can sign in, `profile` its name and picture, `role` its rights in the admin area, `null` for a learner |
| 2b | `GET /api/auth/google` | no | send the browser to Google; `?link=1` links to the current account, `?confirm=password` or `?confirm=delete` only proves who is there; both need a session |
| 2b | `GET /api/auth/google/callback` | no | Google sends the browser back here; always ends with a redirect: `/login`, `/profile?google=linked`, `/profile?confirmed=…`, or one of the two pages with `?error=<code>` |
| 2b | `DELETE /api/me/identities/google` | yes | unlink, also `204` when nothing is linked; `409 last_sign_in_method` |
| reset | `POST /api/auth/password/reset` | no | `email`: send a code for a new password, `201 { "id" }`; earlier codes keep working; `404 no_account`, `503 mail_failed`; 5 codes per account in 24 hours |
| reset | `POST /api/auth/password/reset/check` | no | `id`, `code`: whether the code is right, `204`; changes nothing, and only a wrong code uses up a guess; errors as below |
| reset | `POST /api/auth/password/reset/confirm` | no | `id`, `code`, `password`: set the password, end every session and sign in, `200` like signing in; `400 wrong_code`, `400 code_expired` |
| 3 | `PATCH /api/me` | yes | first name, last name, picture; only what is sent changes; answers the whole profile |
| 3 | `POST /api/me/password` | yes | `current` and the new `password`; without a password so far, a Google sign-in of the last 10 minutes instead of `current`; ends other sessions; `400 wrong_password`, `403 confirmation_needed` |
| 3 | `POST /api/me/logout-all` | yes | end every session |
| 3 | `DELETE /api/me` | yes | delete the account; needs `password`, or the same Google sign-in; same errors |
| 4 | `POST /api/sync` | yes | send and receive changes, always `200`; `409 other_account` if `userId` is not the one of the session, `409 stale_epoch`; at most 1,000 changes and 1 MB, 120 requests a minute |
| 5 | `DELETE /api/me/data` | yes | erase progress, raise `epoch`; takes `userId` like sync, answers `{ "epoch" }`; name, picture and Premium stay; `409 other_account` |
| admin 1 | `POST /api/admin/confirm` | admin | `password`, `204`; for 10 minutes this session may then use the routes marked with *; `400 wrong_password`, `403 password_missing` for an account that only uses Google |
| admin 1 | `GET /api/admin/team` | admin | everybody with a role |
| admin 1 | `POST /api/admin/team` * | admin | `email` and `role`: give an existing account a role, `201`; `404 unknown_email`, `409 already_member` |
| admin 1 | `PATCH /api/admin/team/:id` * | admin | `role`; `404 no_member`, `409 last_admin` |
| admin 1 | `DELETE /api/admin/team/:id` * | admin | take the role away, not the account; same errors |
| admin 1 | `GET /api/admin/log` | admin | what staff did, newest first, `?limit=&cursor=` |
| admin 2 | `GET /api/admin/topics` | editor | what admins changed about topics, their words and the numbers of the classifier; everything else ships in `shared/`. The five routes below answer with the same |
| admin 2 | `PATCH /api/admin/topics/:slug` | admin | any of `nameVi`, `nameZh`, `emoji`, `color`, `hint` for the AI (empty: the one of the app), `hidden`, `mergedInto`; `409 topic_merged` when the other topic is merged itself, `409 topic_has_merged` when others are merged into this one |
| admin 2 | `PUT /api/admin/topics/order` | admin | `order`: every slug once |
| admin 2 | `PUT /api/admin/topics/:slug/words` | admin | `words`, up to 500 with `word` and `weight` from 0 (taken away) to 5, or null for the usual one |
| admin 2 | `DELETE /api/admin/topics/:slug` | admin | back to how the app ships it, except for its place |
| admin 2 | `PUT /api/admin/classifier` | admin | all numbers of `classify()` |
| admin 3 | `GET /api/admin/articles` | editor | articles without their text, the one saved last first; `?show=all`, `mine`, `waiting` (for an admin) or `topic` (needs a topic), `?import=` for those of one upload, `?limit=&cursor=` |
| admin 3 | `GET /api/admin/articles/:id` | editor | the whole article; `404 no_article` |
| admin 3 | `PUT /api/admin/articles/:id` | editor | add or change: the whole content with the `version` it started from, 0 for a new one, whose id the browser makes; `topics: null` leaves them to the rules and the AI. A sentence with `draft: true` has a translation of the AI that nobody has looked at; such an article is `article_incomplete`. Answers the article; sending the same again changes nothing. `403 not_author` when an editor changes the article of somebody else, `409 article_changed` when the version is outdated, `409 article_waiting` when an editor changes one that is submitted, `404 no_article` when it was deleted |
| admin 3 | `DELETE /api/admin/articles/:id` | admin | `204`; `404 no_article`, `409 article_published` while learners can read it |
| admin 4 | `PUT /api/admin/articles/:id` | editor | also takes `import` with `id` and `name` for a new article that comes from a file. The first one creates the upload; `403 not_author` when it belongs to somebody else |
| admin 4 | `GET /api/admin/imports` | editor | uploads of which something is left, the newest first, with the number of `articles` and of those that are `untouched`; `?limit=&cursor=` |
| admin 4 | `POST /api/admin/imports/compare` | editor | `texts`, up to 200 made with `textKey()`: for each an article with the same text, or null. Changes nothing |
| admin 7 | `POST /api/admin/imports/page` | editor | fetches the page behind `url` and answers `html` and the `url` after redirects. Changes nothing. `422` with `page_address` for everything that is not on the public internet, `page_unreachable`, `page_refused`, `page_not_html` or `page_too_large`; 60 an hour per person |
| admin 4 | `DELETE /api/admin/imports/:id` | editor | undo an upload: deletes its untouched articles and answers how many were `deleted` and `kept`; `404 no_import`, `403 not_author` for an editor and the upload of somebody else |
| admin 5 | `GET /api/admin/articles/:id/versions` | editor | the approved versions without their text, the newest first |
| admin 5 | `GET /api/admin/articles/:id/versions/:version` | editor | one of them with its text; `404 no_version` |
| admin 5 | `POST /api/admin/articles/:id/submit` | editor | `version` that was read: let it wait for an admin. This and the next five answer with the article, and repeating them changes nothing; `404 no_article`, `403 not_author`, `409 article_changed`, `409 article_incomplete` |
| admin 5 | `DELETE /api/admin/articles/:id/submit` | editor | take it back |
| admin 5 | `POST /api/admin/articles/:id/return` | admin | `version` and a `note` for the author; `409 article_not_waiting` |
| admin 5 | `POST /api/admin/articles/:id/publish` | admin | `version` that was read: learners get it at once, or from `at` on, at most 366 days ahead; it replaces another version that waits for its time. `409 article_changed`, `409 article_incomplete`, `409 article_visible` when learners have this version already and `at` is later |
| admin 5 | `DELETE /api/admin/articles/:id/publish` | admin | call off the time. If it has come meanwhile, nothing changes, and `liveVersion` in the answer says so |
| admin 5 | `POST /api/admin/articles/:id/archive` | admin | `archived`: take it from learners or give it back; `409 article_unpublished` |
| admin 8 | `GET /api/admin/ai` | editor | whether the server has a key (`enabled`), the `budget` of a month in USD, whether the web app asks by itself (`auto`), what is `spent`, and whether it is `usedUp` |
| admin 8 | `PUT /api/admin/ai` | admin | `budget` up to 1,000 and `auto`; answers the same |
| admin 8 | `POST /api/admin/articles/:id/topic` | editor | `version`: asks the AI when the article has no topic, and answers the article with the same version. `404 no_article`, `403 not_author`, `409 article_changed`, and the errors below |
| admin 8 | `POST /api/admin/ai/translate` | editor | `title` and up to 100 `sentences` with `hanzi`, `vi` and whether a draft is `asked` for, at most 20,000 characters: `items` with one draft or null for each. Changes nothing. Both routes: `409 ai_off` without a key, `409 ai_budget`, `422 ai_refused`, `503 ai_failed`, 600 questions an hour per person |
| admin 5 | `GET /api/articles` | yes | published articles without their text, the one that became visible last first; `?topic=`, `?level=`, `?read=yes` or `no` by what this learner has marked, `?q=` part of the title, `?limit=&cursor=` |
| admin 5 | `GET /api/articles/topics` | yes | the topics that have published articles, with their number |
| admin 5 | `GET /api/articles/:id` | yes | the text, its source and the article to read `next`; `404 no_reading`, also for drafts, planned and archived ones |
| lessons 1 | `GET /api/admin/lessons` | editor | lessons without their sentences, the one saved last first; `?show=all`, `mine`, `waiting` (for an admin) or `built-in` (changed ones among those that ship with the app), `?video=` for those with this YouTube id, `?limit=&cursor=` |
| lessons 1 | `GET /api/admin/lessons/:id` | editor | the whole lesson; `204` for one that ships with the app and that nobody has changed; `404 no_lesson` |
| lessons 1 | `PUT /api/admin/lessons/:id` | editor | add or change, by the rules of articles; `403 not_author`, `409 lesson_changed`, `404 no_lesson`; `409 lesson_waiting` when an editor changes one that is submitted, `409 sentences_fixed` when the sentences of a published one, or of one that ships with the app, would not keep their places. `version: 0` with a built-in id such as `animation-2` starts the change of that lesson; its first version is a large number, so that none is used twice |
| lessons 1 | `DELETE /api/admin/lessons/:id` | admin | `204`; `404 no_lesson`, `409 lesson_published` when it was ever published. One that ships with the app with sentences can always be deleted, which restores it |
| lessons 2 | `POST /api/admin/lessons/:id/submit` | editor | `version` that was read: let it wait for an admin. This and the next three answer with the lesson, and repeating them changes nothing; `404 no_lesson`, `403 not_author`, `409 lesson_changed`, `409 lesson_incomplete` |
| lessons 2 | `DELETE /api/admin/lessons/:id/submit` | editor | take it back; an admin returns it in the same way |
| lessons 2 | `POST /api/admin/lessons/:id/publish` | admin | `version` that was read: learners get it, also when it was hidden; `409 lesson_changed`, `409 lesson_incomplete` |
| lessons 2 | `POST /api/admin/lessons/:id/hide` | admin | `hidden`: take it from learners or give it back; `409 lesson_unpublished` |
| lessons 2 | `GET /api/lessons` | yes | published lessons without their sentences, the newest first |
| lessons 2 | `GET /api/lessons/:id?v=` | yes | `version` and `sentences`. If `v` is the published version, the browser may keep the answer for a year; `404 no_lesson`, also for drafts and hidden ones |

The web app changes the profile through sync, so it also works offline; `PATCH /api/me` remains for old tabs and writes the same fields.

The endpoints marked "reset" belong to [password-reset.md](../specs/password-reset.md); no page uses them yet.

The endpoints marked "admin" belong to [admin.md](../specs/admin.md). Whoever lacks the role gets `404 not_found`, as if they did not exist; without a session it is `401`. The routes marked with * answer `403 password_needed` until `POST /api/admin/confirm` has succeeded, or `403 password_missing`.

Later: `GET /api/leaderboard`, payments, AI features for learners.
