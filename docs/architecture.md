# Architecture

A single-page React app. Everything a learner does is kept in `localStorage` first and then synced with the account on the server in `server/`, described in [backend/architecture.md](backend/architecture.md).

## Startup

1. An inline script in `index.html` puts the saved theme on `<html data-theme>` before first paint.
2. `src/main.tsx` loads the font, then the eight stylesheets in a fixed order: theme, styles, library, practice, learn, account, landing, phone. Later files may override earlier ones, so the order matters. The font for Chinese is loaded after the first drawing.
3. `StoreProvider` (`src/store.tsx`) reads saved data; `src/App.tsx` draws the sidebar and the routes. The sign-in pages and the start page are drawn without the sidebar.

## Where things live

| Area | Files |
|---|---|
| Routes, page frame | `src/App.tsx`; menu entries are `NAV` in `src/data.ts` |
| Pages, one per route | `src/pages/` |
| Shared components | `src/components/` |
| Saved state and its actions | `src/store.tsx` |
| Short messages about what was done, with undo | `src/toast.tsx` |
| Account: who is signed in; requests to the server | `src/account.tsx`, `src/api.ts` |
| What the sign-in pages keep in `sessionStorage` while somebody waits for a code | `src/sign-in.ts` |
| Sync: finding changes, applying answers | `src/sync.ts`; merge rules in `shared/src/sync.ts` |
| Translation | `src/i18n/` |
| Themes | `src/theme.css`, `src/theme.ts` |
| Speech, recording, pronunciation scoring | `src/speech.ts` |
| Lesson playback | `src/player.ts` |
| Word splitting, pinyin input matching | `src/words.ts`, `src/pinyin.ts` |
| Spaced repetition | `src/srs.ts` |
| Vocabulary sets | `src/vocab.ts` (logic), `src/vocab-data.ts` (levels 1 to 3), `src/vocab/` (a file per higher level), `src/use-words.ts` and `src/components/WithWords.tsx` (loading) |
| Strokes of characters, suggested rating for writing | `src/strokes.ts`; drawn by `src/components/HanziPad.tsx` |
| Lessons and transcripts | `src/lessons.ts`, `src/transcripts.ts` |
| Lessons made from a user's video | `src/custom.ts` |
| Lessons that staff have published | `src/library.ts` (list and sentences from the server), `registerPublished()` in `src/custom.ts` |
| Articles that staff have published | asked for page by page, not saved: `getReadings()` and the functions beside it in `src/api.ts`, lists in parts with `src/use-pages.ts`; reading time is counted by `src/use-reading-time.ts` |
| Speaking scenarios | `src/scenarios.ts` |
| Games | `src/games/`, registry in `src/games/index.ts` |
| Dictionary | `src/dictionary.ts`, data in `public/cvdict.txt` |
| Leaderboard | `src/ranking.ts`; sample learners in `src/data.ts` |
| Admin area: pages, menu, requests, styles | `src/admin/` |

## State

`useStore()` returns the saved fields, values derived from them (`streak`, `xp`, `isPremium`, `savedIds`…) and the only functions that may change them.

`src/components/ErrorScreen.tsx` surrounds the whole app: when drawing a page fails, it offers to reload and leaves the saved data alone.

- Every change is written to `localStorage['chinese-learning-web:v1']`.
- Every change goes through `change()`, where `track()` compares the state before and after and notes in `clw:sync` what the server has to be told. A function that changes data needs no code for syncing, but sets `updatedAt` on things that can be edited. When requests are sent is decided in `src/store.tsx`; `prepare()` and `receive()` build a request and apply the answer. The server decides every conflict.
- Data without `reads` was saved by a version that did not know reading progress yet. `loadLocal()` then asks the server for everything again (`catchUp()` in `src/sync.ts`), and `reloadOldTabs()` makes tabs of that version reload, because they would drop `reads` from the shared storage. A later field that older versions must not lose needs the same.
- `clean()` runs on load and on restoring a backup. For each key of `EMPTY` it keeps the saved value only if its basic type matches. It does not look inside objects or arrays.
- How somebody likes to practice (speed, layout, switches, collapsed sidebar) is kept per device in `clw:settings` by `src/device-settings.ts` and is not synced. A new option gets a default there; saved values that are not allowed are dropped.
- Two settings live outside the store because they are needed before React starts: `clw:theme` and `clw:lang`. `clw:account` remembers the signed-in account with its name, picture and role, so that they show while offline; without it the app shows only the start page and the sign-in pages, and only the latter contact the server. This gate is in the browser only: the built-in lessons ship with the web app, so it keeps nothing secret; published ones come from the server, which asks for a session.
- Name and picture sync like everything else. A `profile` without `updatedAt` is from before that; `shownProfile()` decides what to show until the first sync. `saveProfile()` fails only if this device has never seen the profile of the account.
- `clw:unsent:<user id>` holds the data of somebody whose session had ended with unsent changes when another account signed in here.
- `signOut()` sends what is pending and then removes the learning data from the browser. If something could not be sent it answers `false` and changes nothing, unless it is told to give that up. Erasing and restoring a backup go through the server, and every device starts over with `startOver()` when it learns of the new `epoch`.
- `save()` writes the state and `clw:sync` together or not at all. `syncing` tells the profile page how syncing goes; after a failure the store tries again with growing pauses.
- `sessionEnded` means that the browser holds the data of somebody whose session is over; `/` then leads to signing in instead of the start page.
- Dates are local calendar days written `yyyy-mm-dd`; use `dayKey()` and `addDays()`, never `toISOString()`, which would shift the day in Vietnam.
- Sentence scores are a number, or `null` when the learner marked the sentence as passed without automatic scoring. `better()` decides which of two results to keep.

Identifiers are part of the saved data. Changing any of these silently detaches progress:

| Identifier | Built from |
|---|---|
| Lesson `animation-1` | category slug + position in `src/lessons.ts`; add rows at the end only |
| Sentence `0` | position in the transcript |
| Word `爱` | the characters themselves |
| Scenario, game | `id` in `src/scenarios.ts`, `src/games/index.ts` |
| User lesson `yt-<videoId>` | YouTube id |
| Published lesson, a uuid | made in the browser of whoever wrote it; the server keeps its sentences in their places |

These ids were Vietnamese until December 2026. `src/renamed-ids.ts` converts them when saved data or a backup is loaded.

Words of level 4 and above are fetched when needed: for a set, a review, the list of learned words, the dictionary, or a word tapped in a conversation. Until then the app knows only their ids, topics and levels, from `src/vocab-data-index.ts`; `npm test -- -u` writes that file and `npm test` fails when it is outdated. Count progress with the ids in `LEVELS`; before reading a meaning or example from `WORDS`, wait with `useWords()` or `WithWords`.

Vocabulary sets (`hsk-1-3`) follow the topics in the data, numbered from the start of the level, so adding words or topics moves words between sets. This is safe: progress is stored per word. A word stands only in its lowest level. `FORMER` keeps words that no level teaches any more but that learners may have to review.

## User lessons

A video with subtitles becomes a lesson. `registerLesson()` adds it to the shared `LESSONS` and `TRANSCRIPTS` at run time, so practice screens treat it like a built-in one. Read those two at the time of use; a copy made at import misses user lessons.

## Published lessons

`src/library.ts` asks for `GET /api/lessons` while somebody is signed in, and `registerPublished()` puts the lessons into the shared `LESSONS` and `CATEGORIES`, behind the built-in ones. One with a built-in id takes the place of that lesson, until it is hidden or restored; `SHIPPED` keeps what the app ships. The last list is kept in `clw:lessons` and used when the app starts, so that the lessons are there without a connection.

- A component that reads `LESSONS` or `CATEGORIES` calls `useLibrary()`, or it is not drawn again when the list changes.
- Their sentences are not in `TRANSCRIPTS`. Ask `lengthOf(id)` how many a lesson has, 0 meaning that it cannot be practiced yet; `PracticePage` fetches them with `fetchSentences()`. The address contains the version, and the browser keeps the answer, so lessons that were opened before work offline. A changed built-in lesson that was not opened before falls back to the sentences that ship with the app: they have the same places.
- Scores of a lesson that is not in the list are kept but not counted.

## Playback

`usePlayer()` hides two engines behind one interface. A lesson with a `youtubeId` and timed sentences plays through the YouTube player; anything else is read out by the browser's Mandarin voice, and so is a video that YouTube refuses to play.

## Speech

- Speaking uses `speechSynthesis`, listening uses `SpeechRecognition` (Chrome, Edge, Safari). `canRecognize` is false elsewhere, and screens then offer typing or self-assessment.
- The voices are those of the device. `useMaleVoice()` is false where there is no male Mandarin voice (Chrome on a computer); screens then offer a single voice instead of an altered one. `prepareVoice()` makes the first word of a practice session start sooner.
- Recordings of our own are planned; read [decisions/0004-voices.md](decisions/0004-voices.md) before adding another source of sound.
- `src/speech.ts` reads `window` when imported. Unit tests define it in `tests/unit/setup.ts`; server code must not import this file.

## Dictionary

`public/cvdict.txt` is about 10 MB, fetched on first use, not bundled. A search reads all of it once, so the page waits for a pause in typing. The columns are simplified, traditional, pinyin, meanings, measure words. `search()` reads what was typed in one language, chosen on the page: Chinese as characters or pinyin (`zh`, the default) or Vietnamese (`vi`, `?from=vi`); a page without results offers the other one if that finds something. Each entry has its meanings a second time without accents (`vi`), so that "bac si" finds 医生; words spelled exactly as typed come before those with other accents ("cha" before "chà"), and words of the HSK levels before the others. The meanings of the HSK sets are searched too and shown first (`meaningsOf()`), because CVDICT lacks some everyday ones, such as "bố" for 爸爸. An open entry shows `WritePad`, which counts neither as practice nor for the review schedule. Its CC BY-SA 4.0 license requires the credit shown on the dictionary page.

## Writing

`loadStrokes()` in `src/strokes.ts` fetches `/strokes/<group>.json`, where 32 neighbors in Unicode share a file; it answers `null` for a character without data and fails when there is no connection. A plugin in `vite.config.ts` serves these files from the package `hanzi-writer-data` and writes them into the build, so they are not in Git. `HanziPad` checks the strokes with `hanzi-writer`, which needs real color values, so it reads the tokens and draws again when the theme changes. Read [decisions/0005-hanzi-font-and-strokes.md](decisions/0005-hanzi-font-and-strokes.md) before changing the font or the data. The credit on the page and the texts in `public/licenses/` are required by the licenses.

## Admin area

What it does is described in [specs/admin.md](specs/admin.md). Under `/admin` the frame of `src/App.tsx` stays (sidebar, drawer, remembered scroll position), with the menu from `src/admin/nav.ts` and without `BottomNav`. The pages and `src/admin/admin.css` are fetched when somebody opens the area.

- The role comes with `GET /api/session`. The one in `clw:account` only chooses the menu while the answer is on its way: nothing is asked under `/api/admin` before `confirmed` is true in `useAccount()`. Without a role the addresses are unknown ones, like any other.
- Requests stand in `src/admin/api.ts` and go through `useAsk()`. When the server answers `not_found`, the role may be gone; the app then asks who is signed in, and the area closes.
- Topics and the classifier are one pure function, `classify()` in `shared/src/classify.ts`, with its words in `shared/src/topic-words.ts` and its numbers in `shared/src/topics.ts`. The server sends only what admins changed; `useTopics()` in `src/admin/use-topics.ts` puts both together. The words are large, so only pages of the admin area may import them.
- AI: `useAi()` in `src/admin/use-ai.ts` gives null unless the server has a key, and then nothing about AI is drawn. The page asks for a topic after saving, never while saving. Drafts of translations come in parts through `useTranslating()`; the pure functions in `src/admin/ai-drafts.ts` put them in and keep their mark `draft` when the whole text is read anew.
- `usePasswordAgain()` gives a `ConfirmDialog` the field for the password, which appears only if the server asks for it.
- Writing an article: `src/admin/article-text.ts` turns the typed text into sentences with pinyin and translation and back, reads files and suggests the level; the topic comes from `sortArticle()` in `shared/src/articles.ts`, which the server uses too. Neither knows React.
- Writing a lesson for dictation and shadowing: `src/admin/lesson-text.ts` reads subtitles with their times and puts a translation from a second file to the right sentences. `src/admin/cutting.ts` joins, splits and times them as pure functions; `src/admin/use-cutting.ts` adds the chosen sentence, undo and the keys, and `src/admin/use-preview.ts` plays a single one while its times change. Lines of a draft are never changed in place: undo and `essence()` in `src/admin/lesson-drafts.ts` rely on it.
- What the editors of articles and lessons share: `src/admin/use-writing.ts` (draft, saving, two people at once), `src/admin/Writing.tsx` (its parts on the screen) and `src/admin/drafts.ts`, which keeps what was typed and not yet saved in `clw:article:<user id>:<id>` and `clw:lesson:<user id>:<id>`. It is removed when the server has the same, and otherwise shows in the list.
- Uploading many articles: `src/admin/Upload.tsx`. `src/admin/upload-files.ts` turns files into articles and says what is wrong with each; it uses `src/admin/csv.ts` for tables, `src/admin/docx.ts`, which loads `fflate` only for a Word file, and `src/admin/pdf.ts`, which loads pdf.js only for a PDF. `src/admin/pdf-text.ts` makes paragraphs of the pieces that pdf.js finds; older Chinese PDFs need the character maps under `/cmaps/`, which a plugin in `vite.config.ts` serves from the package, like the strokes. Its worker is a `.mjs` file, which the web server has to send as JavaScript. The server fetches the page behind a link, and `src/admin/page-text.ts` picks the article out of it with `DOMParser`, where nothing runs or loads; never put such HTML into the page. Nothing is sent before somebody presses the button, except links and the Chinese characters of each text, to find those that exist already. Each article is then a request of its own, so that one that fails does not touch the others.
- Publishing an article: `src/admin/ArticlePublish.tsx`. Where it stands follows from `standingAt()`, `visibilityOf()` and `isUnapproved()` in `shared/src/articles.ts`. An answer of the server can be older than the time that was set, so the page always asks `standingAt()`.
- Trying a lesson: `/admin/lessons/:id/try` shows the practice screens inside `TrialStore` (`src/store.tsx`), where scores last as long as the page and minutes are not counted.
- Apart from these drafts, what these pages show about others is neither saved in the browser nor part of `useStore()`.

## Interface language

Read [decisions/0001-translation-in-jsx-runtime.md](decisions/0001-translation-in-jsx-runtime.md) before touching `src/i18n/` or `vite.config.ts`.
