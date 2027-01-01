# Data model

The PostgreSQL tables. `server/prisma/schema.prisma` is the source of truth.

## Conventions

- Tables and columns in `snake_case`, mapped to camelCase in Prisma. Times are `timestamptz` in UTC.
- **Compare times in Prisma with a `Date`, never in SQL with `now()`.** Prisma writes and reads times as if the time zone of the database were UTC. Where it is another one, as on a computer in Vietnam, what is stored is shifted by its offset, which only shows in raw SQL. If raw SQL has to write a time, use `now() AT TIME ZONE 'UTC'`, as `server/scripts/make-admin.mjs` does.
- **A practice day is a `date` sent by the client**: the learner's local day. Never derive it from a server time. Sync ignores days more than one day ahead; refusing the request would block a device with a wrong clock for ever.
- Everything belonging to a user has `user_id` with `ON DELETE CASCADE`. What staff leave behind does not belong to them: it points to them with `actor_id`, `subject_id`, `author_id` or `editor_id` and `ON DELETE SET NULL`.
- Synced tables have `rev bigint` (see the sync protocol) and an index on `(user_id, rev)`.
- Tables whose rows can be edited or deleted also have `updated_at` (client time of the change) and `deleted_at`. A deleted row keeps no content.
- Ids created by the client (lists, talks, scenarios) are only unique per user, so the key is `(user_id, id)`.

## Tables

| Table | Key | Columns | `State` field |
|---|---|---|---|
| `users` | `id` uuid | `email` unique in lower case, `password_hash` null without a password, `first`, `last`, `avatar`, `profile_updated_at`, `skip_cloze_intro`, `premium_until`, `role` null for a learner, `epoch`, `rev`, `own_rev` (last change of profile or `skip_cloze_intro`), `created_at` | `profile`, `skipClozeIntro`, `premiumUntil` |
| `identities` | `provider, subject` | `user_id`, `email` as last reported, `created_at`; unique `(user_id, provider)` | |
| `registrations` | `id` uuid | `email` not unique, `password_hash`, `code_hash`, `attempts`, `expires_at` of the code, `created_at` | |
| `password_resets` | `id` uuid | `user_id`, `code_hash`, `attempts`, `expires_at`, `created_at` | |
| `sessions` | `token_hash` | `user_id`, `created_at`, `last_used_at`, `expires_at`, `confirmed_at` when staff last typed the password again, `user_agent` | |
| `audit_log` | `id` serial | `at`, `action`, `actor_id` null for a command on the server, `subject_id`, `detail` jsonb | |
| `topics` | `slug` | `name_vi`, `name_zh`, `emoji`, `color`, `hint`, `position`, `merged_into`, each null when it is as the app ships it; `hidden` | |
| `topic_terms` | `topic`, `word` | `weight`; 0 is a word taken away from the topic | |
| `settings` | `key` | `value` jsonb; under `classifier` the numbers that differ from the usual ones, under `ai` the budget and whether to ask by itself | |
| `ai_calls` | `id` serial | `at`, `kind` (`topic`, `translation`), `model`, `input_tokens`, `output_tokens`, `cost` in USD, `result` (`running`, `ok`, `refused`, `broken`, `failed`) | |
| `articles` | `id` uuid from the browser | `state` (`draft`, `waiting`, `returned`), `note`, `archived`, `version`, `title`, `sentences` jsonb, `hanzi` their number of characters, `topic`, `more_topics`, `topics_by`, `evidence` jsonb, `level`, `level_by`, `source`, `source_url`, `rights`, `author_id`, `editor_id` who saved it last, `created_at`, `updated_at`, `text_hash`, `import_id` the upload it came with | |
| `imports` | `id` uuid from the browser | `name` of the files, `author_id`, `created_at` | |
| `article_versions` | `article_id, version` | the approved `title`, `sentences` jsonb, `hanzi`, `translated` whether each sentence has a translation, `topic`, `more_topics`, `level`, `source`, `source_url`, `rights`; `visible_from`, `visible_until` null while nothing follows, `published_at` when learners got the article first | |
| `lessons` | `id` text from the browser | `version`, `title`, `cover`, `emoji`, `category`, `youtube_id`, `sentences` jsonb, `length` their number, `level`, `level_by`, `source`, `source_url`, `rights`, `submitted_version`, `published` jsonb, `published_sentences` jsonb, `published_version`, `published_at`, `hidden`, `author_id`, `editor_id`, `created_at`, `updated_at`; lessons for dictation and shadowing written by staff | |
| `check_ins` | `user_id, day` | `rev` | `checkins` |
| `practice_minutes` | `user_id, device_id, day, skill` | `minutes` double, `rev` | `minutes` |
| `sentence_scores` | `user_id, mode, lesson_id, sentence` | `score` smallint, null = self-assessed; `rev` | `dictation`, `shadowing` |
| `cards` | `user_id, word` | `due`, `days`, `ease`, `reviewed_at`, `rev` | `cards` |
| `word_lists` | `user_id, id` | `name`, `updated_at`, `deleted_at`, `rev` | `lists` |
| `list_words` | `user_id, list_id, word` | `pinyin`, `vi`, `added_at`, `updated_at`, `deleted_at`, `rev` | `lists[].words` |
| `favorites` | `user_id, lesson_id` | `updated_at`, `deleted_at`, `rev` | `favorites` |
| `article_reads` | `user_id, article_id` | `updated_at` when it was marked as read, `deleted_at` when the mark was taken away, `rev` | `reads` |
| `videos` | `user_id, id` | `title`, `lesson` jsonb, `updated_at`, `deleted_at`, `rev` | `videos` |
| `talks` | `user_id, id` | `scenario_id`, `title`, `partner`, `at`, `used`, `total`, `lines` jsonb, `rev` | `talks` |
| `scenarios` | `user_id, id` | `data` jsonb, `updated_at`, `deleted_at`, `rev` | `scenarios` |
| `game_bests` | `user_id, game` | `score`, `rev` | `best` |

`due` and `at` are epoch milliseconds in the app and `timestamptz` in the database; convert in one place.

## Reasons

- `registrations` is apart from `users`, so that every row in `users` has a confirmed email and an unconfirmed request blocks nobody.
- `password_resets` is apart from `registrations`, which belong to an email without an account and must hold a password hash. An account may have several, so that a stranger who asks for a code does not cancel the owner's.
- `identities` holds the outside ways to sign in: `provider` is `google`, `subject` its permanent id for the person. Another provider is a new value, not a new column. Provider tokens are not stored, because nothing needs them after signing in.
- `role` is text that Zod checks when it is read, so that a new role needs no migration; unknown text gives no rights.
- `topics`, `topic_terms` and `settings` hold only what admins changed. The rest ships in `shared/src/topics.ts` and `shared/src/topic-words.ts`, so deleting a row restores it, and rows that a version of the app does not know are left out when reading.
- `lessons` works like `articles`, without topics. `id` is text, because a changed built-in lesson keeps its id; `sentences` may hold `start` and `end` in seconds.
- The state of a lesson follows from its columns and is not saved: never published is a draft, `submitted_version` means that it waits, `version` above `published_version` that learners do not have the last changes. Learners are answered from the `published…` columns only, so a draft cannot reach them. `published_at` is the first time and never changes.
- `articles.version` goes up with each change; who sends an older one is refused. `evidence` is what `classify()` said when title or characters last changed, so that words changed by admins later do not move an article. What the AI said about the same text stands there too, under `ai`; `topics_by` is `rules`, `ai` or `person`.
- `ai_calls` is there for the budget. A row is written before the request with the most that it can cost. It says neither who asked nor about what.
- `articles.text_hash` is the SHA-256 of `textKey()` in `shared/src/articles.ts`: the Chinese characters alone, so that other punctuation does not hide the same text. Whoever changes `textKey()` has to compute the column again in a migration.
- `imports` has a row from the first article of an upload on. It is deleted when undoing leaves nothing of it; the list leaves out uploads whose articles were all deleted one by one.
- Learners are answered from `article_versions` only, so a draft, a note or a name cannot reach them. Which version they get follows from comparing `visible_from` and `visible_until` with the clock, so no job has to run when a time comes. At most one version of an article lies in the future.
- `audit_log` holds small facts only, never content, names or secrets, because it outlives the accounts it is about. Entries older than a year are not shown any more and are deleted when the next one is written.
- `lesson`, `lines` and `data` are `jsonb` because they are always read and written whole. Their shape is checked with Zod.
- Vocabulary and the built-in lessons with their transcripts are **not** in the database. They ship with the web app. A row of `lessons` with a built-in id replaces that lesson, and deleting it brings the built-in one back; `shared/src/built-in-lessons.ts` tells the server their ids and the Chinese text of their sentences. `lesson_id`, `word` and `game` are plain text without foreign keys. That is why those ids must never change.
- `article_reads` has no foreign key to `articles`: a device that was offline may still send a mark for an article that was deleted meanwhile, and refusing it would hold up its sync for ever.
- `practice_minutes` is per device so that repeating a sync cannot add time twice.
- `avatar` holds a data URL today. Limit it to 200 KB in the schema; moving pictures to file storage is a later step.
- Streak, XP and level are computed, not stored, with the same rules as `src/store.tsx`.

## Migrations

Created with Prisma and committed. Never edit one that has been merged. Removing or renaming a column takes two releases: first stop using it, then drop it.
