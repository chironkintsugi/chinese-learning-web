# Admin area and reading passages

**Status:** approved by the owner on 2026-12-30. Milestones 1 to 7 are done; the table under [Milestones](#milestones) shows the rest.

## Problem and goal

All learning content is part of the source code, so adding one text means changing code and releasing the app. There is no section for reading, and nobody has more rights than a learner: giving somebody Premium or blocking an account means editing the database by hand.

With this feature an editor uploads Chinese reading passages, the app suggests a topic and an HSK level for each, an admin approves them, and learners read them in a new section, "Bài đọc". Admins also look after accounts.

## Behavior

### The way of an article

An article comes in by pasting, from a file or from a link. The app splits it into sentences, adds pinyin and suggests topic and level. The editor corrects it and submits it. An admin publishes it at once, sets a time for it, or returns it with a note.

| State | Meaning |
|---|---|
| Nháp | being written |
| Chờ duyệt | submitted; the editor can take it back |
| Bị trả lại | returned with a note, can be changed and submitted again |
| Hẹn giờ | approved, visible from a set time on. No job runs for this: queries compare the time |
| Đã xuất bản | visible to learners |
| Lưu trữ | no longer visible, kept |

- **Changing a published article:** learners go on reading the approved version until the new one is approved. Approved versions are kept and can be brought back: the page opens one for reading and puts it into the editor, from where it goes the usual way.
- The states follow from three things: what the working copy waits for (nothing, an admin, or its author after it was returned), which approved version learners have or will get, and whether the article is archived. So a published article can wait for approval at the same time.
- **A time** can be changed or called off, up to a year ahead. Only one version waits for its time. An archived article that gets a time appears then, not earlier.
- **Deleting** is possible only while learners cannot read the article; a published one is archived first.
- **An article can be submitted when** it has a title, a topic, a source and the right to use it (own text, permission, open license), and no draft translation that nobody has looked at.
- Two people changing the same article at once do not overwrite each other: the second one is told and chooses.
- **Text with translations.** A Vietnamese line below a Chinese one is its translation, and an empty line begins a paragraph. If both lines have the same number of sentences, they are paired one by one; otherwise the Chinese line stays whole, and the page says so. Lines with nothing but pinyin are ignored. Vietnamese lines that belong to no Chinese one are named, not dropped in silence.
- **Pinyin** is written by the app and can be corrected for each sentence. A correction stays as long as the Chinese sentence does.
- Colleagues see each other's names, never the email address.

### Roles

| | Editor (Biên tập viên) | Admin (Quản trị viên) |
|---|---|---|
| Write, upload, submit | yes | yes |
| Articles of others | read | change |
| Approve, set a time, take down, delete | no | yes |
| Topics, classifier, own fields | read | change |
| Learners, Premium, team, log | no | yes |

Somebody without a role is a learner. For them the admin area does not exist: the page says "Không tìm thấy trang", and the API answers 404. Role changes count from the next request on.

- The first admin is made by the owner on the server with `npm run make-admin -- <email>`. There is no way through the web.
- Further people are added by the email of an existing account.
- The last admin can neither be removed nor become an editor. Deleting their own account stays possible, as for everybody; `make-admin` then makes the next one.
- **Changing roles, blocking and Premium ask for the password again.** The session remembers it for 10 minutes. An account that only uses Google has to set a password first.
- What people do here is written to a log, in the same transaction as the change. Saving the same article again within an hour is one entry. It holds who, what, about whom and small facts such as the new role, never content or secrets. Entries older than 12 months are deleted.

### Sorting into topics

1. **Splitting into words** with `Intl.Segmenter`, which browsers and Node have. Neighbors are joined when the word list knows the longer word, so that 人工智能 is found.
2. **Counting.** Each word adds to its topic. A word that belongs to several topics adds less to each, repeating it adds less every time, and a word in the title counts more. Words that any text may use, such as those of HSK 1 and 2, count half, and topics that such words speak for all the time, such as family, are held back.
3. **Deciding.** The rules call a topic certain when enough different words speak for it and it is far ahead of the second. Otherwise Claude Haiku 5.5 is asked. If it is not set up, fails, declines or its budget is used up, the article waits under "Cần chọn chủ đề".
4. **Showing why.** Editors see the first three suggestions, the words that spoke for them, and who decided: rules, AI or a person. One click changes the topic. A topic chosen by a person is never overwritten.

**Asking the AI.** Saving never waits for it: the article is saved first, and then the page asks about it. Admins can switch that off; a button "Hỏi AI" always stays. The AI gets the title, the characters and the topics in use, each with a hint that admins can change, and answers one topic or none. Its answer belongs to that text: a better translation keeps it, other characters do not. It makes no new version, so an upload can still be undone. An upload asks about each uncertain article; when the budget is used up, or after the third question without an answer, it stops asking and says so.

**Budget.** 2 USD for each calendar month (UTC) to start with. Before a request, the most that it can cost is taken out of the budget and afterwards replaced with what it did cost, so that many at once cannot overshoot. When nobody knows whether an unanswered request was billed, the most stays. If the connection breaks and the request is repeated by itself, the first try is not counted.

An article has one main topic and up to two more. The server decides what is saved; the browser runs the same function only for the preview.

The word list starts from the 238 topics of the HSK vocabulary in this app, assigned to 22 topics for articles, with words added by hand where that is too thin, mainly for HSK 1 and 2. It ships with the code: `shared/topic-words.txt` is the source, `npm test -- -u` writes `shared/src/topic-words.ts` from it. The database holds only what admins changed, so that restoring a topic means deleting those rows. Its place in the list stays, because the order has a button of its own.

A topic can be merged into another one: its words then speak for that one. There are no chains, so a topic that others are merged into cannot be merged itself. New topics cannot be added; that needs a slug in the code.

The first topics, with slugs that never change: `food`, `family`, `health`, `education`, `work`, `business`, `shopping`, `travel`, `nature`, `environment`, `technology`, `science`, `sports`, `entertainment`, `culture`, `history`, `language`, `media`, `society`, `city`, `emotions`, `daily-life`. They have nothing to do with the topics of the lesson library under `/topics/:slug`.

**The HSK level** is suggested as the lowest level whose words, with those below it, cover 80% of the words of the text. Editors can change it.

### Sources

| Source | How |
|---|---|
| Pasted text, `.txt`, `.md` | a Vietnamese line below a Chinese one is its translation |
| Word `.docx` | unpacked in the browser with `fflate` |
| CSV | one article per row; the editor says which column is what |
| PDF with text | read in the browser with `pdfjs-dist`, up to 50 pages; a scan without text is named as such |
| Link | the server fetches the page, the browser picks the article out of it |

Files are read in the browser and only text is sent, as JSON. The server neither accepts nor keeps files, and nothing stores or shows HTML from outside. UTF-8 and GB18030 are recognized. Each file has a preview before anything is saved, a broken row does not hold up the others, a text that exists already is pointed out, and a whole upload can be undone.

- **A table.** Columns are recognized by their names in Vietnamese, Chinese or English, or else by what stands in them, and the editor can change each: title, text, translation, topic, level, source, link. A translation in a column of its own is paired line by line, or else sentence by sentence; if neither fits, it is left out and the page says so. A row whose quotation marks do not fit is given up alone.
- **A PDF** knows only where each piece of text stands, so the app puts lines and paragraphs together again. Page numbers, headers that repeat and pinyin above characters are left out. Pages without text are named, and so are files with a password or without a table of their characters. Columns are read in the order in which the file holds them.
- **A link.** The app takes the part of the page with most of the running text and says that it may be too much or too little. Title, source and link come from the page; the right to use it is still chosen by a person. Pages that show their text only after running scripts cannot be read, and the page says so.
- **Source and rights** are chosen once for the whole upload. An article that names its own source in the table, or comes from a link, keeps that one.
- **The same text** is one with the same Chinese characters in the same order, whatever stands between them. It is left out unless the editor chooses it. Texts that are only similar are not found.
- **Undoing** deletes the articles that are still as they came. What somebody has saved, submitted or published since stays, and the page says how many. An editor undoes their own uploads, an admin all. Unlike other deleting this is open to editors, because nobody has worked on these articles yet.
- **When the connection breaks**, the upload stops and goes on from there. An article that is sent twice stays one.

### Translation

It comes from the file or is typed. "Dịch nháp bằng AI" asks Haiku for a draft of the missing sentences, up to 20 at a time, so that the first ones come soon; it can be stopped and undone. Drafts are marked, and the article can neither be submitted nor published before somebody has looked at each: "Đã xem" goes on to the next one, and correcting a draft counts as looking at it. Other translations are never replaced.

### For learners

- `/reading`: articles by topic, level and whether they were read, with a search in the titles. Like every page it needs an account.
- `/reading/:id`: pinyin and translation can be switched off, a tapped word shows its meaning and can be saved, each sentence can be heard in the voice of the device, the article can be marked as read, and the next one follows. The source is named.
- A meaning comes from the HSK vocabulary. For other words the page says that it has none and links to the dictionary, whose 10 MB are too much to load here.
- What was read is synced. Reading time counts for XP and streak: while the page is in sight and somebody has moved, typed or scrolled within the last two minutes. Less than 10 seconds count as a glance, not as practice.
- `/premium` says "Được tặng đến …" when an admin gave it. `/profile` says what admins can see: email, name and totals, never conversations, own scenarios, videos or word lists.

### Cases

| Case | What happens |
|---|---|
| Somebody loses the role while the area is open | the next request answers 404, and the page asks who is signed in and then shows that it does not exist |
| Somebody gives up their own role | they go on to a page that they may still open: the overview as an editor, otherwise the home page |
| Server cannot be reached | the area says so and offers to try again; typed text stays in the browser |
| No key for Claude | everything about AI is hidden, the rest works |
| Author deletes the account | articles and log stay, without a name |
| Many rows | lists load in parts with `?limit=&cursor=` |
| Phone | the table of articles becomes cards, the menu a drawer |
| Keyboard | everything works without a mouse; order is changed with buttons, not only by dragging |

## Out of scope

Statistics about all learners, announcements and the changelog, payments, articles only for Premium, lessons for dictation and shadowing (they have [a plan of their own](lessons.md)), uploading pictures (an article has an emoji and a color), questions about a text, reading text from scanned pages.

## Data

Only additions; nothing that exists changes. Each milestone brings its own tables.

| Table or column | Milestone | Holds |
|---|---|---|
| `users.role` | 1 | `editor`, `admin`, or null for a learner |
| `sessions.confirmed_at` | 1 | when the password was last typed for a sensitive change |
| `audit_log` | 1 | the log |
| `topics` | 2 | slug, names in Vietnamese and Chinese, emoji, color, position, hidden, merged into; milestone 8 adds a hint for the AI |
| `topic_terms` | 2 | words added, removed or weighted by admins |
| `settings` | 2 | numbers of the classifier; from milestone 8 on also the AI budget and whether to ask by itself |
| `articles` | 3 | the working copy: title, sentences as `jsonb`, topics with their origin and evidence, level, source and rights, state, version, who wrote it and who saved it last |
| `imports`, `articles.import_id`, `articles.text_hash` | 4 | which upload an article came with; how the same text is found again |
| `articles.note`, `articles.archived` | 5 | what an admin wants changed; taken from learners |
| `article_versions` | 5 | approved versions, never changed, with the time from which and until which learners get them |
| `article_reads` | 6 | what a learner has read; synced |
| `ai_calls` | 8 | tokens, cost and result of each request to Claude, no text |
| `custom_fields`, `admin_views` | 9 | own fields, saved views; values of own fields are `jsonb` on the article |
| `admin_prefs` | 10 | tiles and their order, per person |
| `users.blocked_at`, `users.blocked_reason` | 11 | |

- Rows that staff leave behind point to them with `author_id`, `editor_id`, `actor_id` or `subject_id` and `ON DELETE SET NULL`. A column called `user_id` means "belongs to this person" and is deleted with the account, which `server/test/me.test.ts` checks for every table.
- Sentences have the shape of `Sentence` in `src/transcripts.ts`, so the existing word splitting and pinyin work, plus an optional `para` where a new paragraph begins.
- **Sync, milestone 6.** A new kind `reads`, merged by the newest time, and a new kind of practice, `reading`, in `minutes`. A tab that is open during the update does not know them. Since milestone 1 it leaves out what it does not know instead of failing, but it has then seen the revision. The new version therefore asks once more from `since: 0` when it meets a device that synced with an older one. It recognizes one by saved data without `reads`. Older tabs of the same browser would drop what they do not know from the shared storage, so the new version makes them reload.
- **Taking Premium away sets `premium_until` to now, not to null.** `receive()` in `src/sync.ts` keeps the old date when the server answers null, because that also means "there never was any".

## Security

- Every route under `/api/admin` carries `@Staff(…)`, which reads the role from the database for each request. `server/test/admin.test.ts` finds the routes by itself and fails for one whose access is not listed.
- Hiding a link in the web app is only tidiness.
- **Links** (milestone 7): only `http` and `https`, no private or local addresses, checked again after each redirect and for the address that is really used, 10 seconds, 2 MB, only HTML, 60 pages an hour per person. The request names neither this app nor its owner.
- **AI** (milestone 8): `ANTHROPIC_API_KEY` stays on the server. Only the text of articles goes out, never anything about learners. The text is data, not instructions: the worst it can do is a wrong suggestion, which a person sees. A budget per month is checked before each request, and a person can ask 600 questions an hour. `ai_calls` and the server window never hold what was sent or answered.
- **Rights.** Somebody else's text needs permission or an open license, and every article names its source. A link is not a permission.

## Interface

The area stands in the frame of the app with a menu of its own. Its pages in `src/admin/` are fetched only when somebody opens it. It uses the same components, the 10 themes and both languages. The entry is in the account menu.

| Screen | Route | Milestone |
|---|---|---|
| Overview: tiles that each person chooses and orders | `/admin` | 1 as a plain start page, 10 |
| Articles: columns, conditions, saved views, changing many at once with undo | `/admin/articles` | 3, 9 |
| Writing: text at the left; topic, level, source, own fields and what is missing at the right | `/admin/articles/:id` | 3, 5 |
| Upload: several files, preview, columns of a CSV, undo | `/admin/import` | 4, 7 |
| Topics: names, order, hidden, merging, words and weights, restore | `/admin/topics`, `/admin/topics/:slug` | 2 |
| Classifier: weights, limits, when to ask the AI, budget, trial run on existing articles before saving | `/admin/classifier` | 2, 8, 10 |
| Own fields: text, number, one choice, several choices; usable as column, condition and in bulk; optionally shown to learners | `/admin/fields` | 9 |
| Learners: search, progress, Premium, sign out everywhere, block | `/admin/learners`, `/admin/learners/:id` | 11 |
| Team | `/admin/team` | 1 |
| Log | `/admin/log` | 1 |

## Milestones

Each fits one chat and leaves the app working. Start with: "Implement milestone N of docs/specs/admin.md". Milestone 11 needs only milestone 1 and can come earlier.

| # | Milestone | Status |
|---|---|---|
| 1 | Roles, frame, team, log | done |
| 2 | Topics and rules | done |
| 3 | Writing | done |
| 4 | Uploading many | done |
| 5 | Approving, publishing, reading | done |
| 6 | Reading progress | done |
| 7 | PDF and links | done |
| 8 | AI | built; accuracy and cost still have to be measured |
| 9 | Table and own fields | |
| 10 | Trial run and overview | |
| 11 | Learners and Premium | |

1. **Roles, frame, team, log.** **Done when:** a test goes through every admin route as visitor, learner, editor and admin; a learner who opens `/admin` sees that the page does not exist, and no admin route is asked; taking a role away counts at once; two admins who remove each other at the same moment do not both succeed.
2. **Topics and rules.** One pure function in `shared/` for browser and server; a file with the words, written by `npm test -- -u` like `src/vocab-data-index.ts`; the two pages, with a box to try a text. **Done when:** on at least 60 passages that were not used for tuning, "certain" is right in 9 of 10, and the right topic is among the first three in 9 of 10. If not, make the limits stricter and report the real numbers; do not make the passages easier. **Measured:** see [How well the rules sort](#how-well-the-rules-sort).
3. **Writing**, with pasting, `.txt` and `.md`. Reuses `pinyinOf()` in `src/custom.ts`, `toWords()` in `src/words.ts` and `LEVEL_OF` in `src/vocab.ts`. **Done when:** a text with translations between the lines ends up in the right places; two people do not overwrite each other; nothing typed is lost without a connection.
4. **Uploading many**: Word, CSV, several files. **Done when:** a CSV with 200 articles goes through; a broken row does not stop the others; duplicates are pointed out; an upload can be undone.
5. **Approving, publishing, reading.** Versions, times, the pages for learners, the menu entry. **Done when:** learners never receive a draft, a note or the name of an author; an article with a time appears by itself; the menu still needs no scrolling at 600px (`tests/e2e/sidebar.spec.ts`).
6. **Reading progress.** **Done when:** what was read on one device shows on another; old saves and backups still load; a tab opened before the update goes on syncing, and after a reload nothing is missing.
7. **PDF and links.** The character maps for Chinese PDFs are served by the app itself, like the strokes in `vite.config.ts`. **Done when:** Chinese PDFs are read correctly; a scan is named as such; tests refuse every kind of local address.
8. **AI.** **Done when:** without a key everything else works; the budget stops requests and the page says so; a refusal or a broken answer leaves the article under "Cần chọn chủ đề"; accuracy and cost are measured on the passages of milestone 2 and reported. **Open:** see [How well the AI sorts](#how-well-the-ai-sorts).
9. **Table and own fields.** **Done when:** a reload or a shared link keeps the conditions; undo gives each article its old value; everything works by keyboard.
10. **Trial run and overview.** Also how many suggestions people kept, and words suggested from corrected articles, which count only after an admin accepts them. **Done when:** a trial changes nothing; topics chosen by people stay as they are.
11. **Learners and Premium.** **Done when:** giving and taking away show after the next sync; a blocked account gets in neither with password nor with Google nor by resetting the password, and its progress is kept.

New packages, approved with this spec: `fflate` (milestone 4), `pdfjs-dist` (7), both loaded only on the upload page, and `@anthropic-ai/sdk` (8) on the server.

## How well the rules sort

Each measurement used 88 new passages, four for each topic, from HSK 1 to 6, among them dialogues, letters and notices. The word list, the function and the numbers were frozen before the passages were written, and each set was measured once.

| Measurement | First suggestion right | Right one among three | Called certain | Certain and right |
|---|---|---|---|---|
| First, limits as first chosen | 70 (80%) | 78 (89%) | 68 (77%) | 58 of 68 (85%) |
| Second, on other passages | 72 (82%) | 83 (94%) | 42 (48%) | 39 of 42 (93%) |

The first one missed both goals. Everyday topics such as family and feelings collected points in every text, so they are held back now; a topic also has to be twice as strong as the second one instead of one and a half times, and words were added. The passages of the first measurement then belonged to those used for tuning.

What the numbers do not say:

- An AI wrote the passages, as it did the word list. Real articles may do worse; milestone 10 can compare with what people chose.
- 42 passages are few: with another set, "certain" could well come out a little below 9 in 10.
- For about half of the articles the rules are not certain, so a person or, from milestone 8 on, the AI decides.
- `society` is by far the weakest: in the second measurement none of its four passages had it first, and for three it was not among the three. Texts about it use the words of other topics, such as health or family.

`tests/unit/classify-passages.test.ts` repeats the second measurement on `tests/data/passages/check.txt`. Whoever improves the list with the mistakes in that file has to write new passages before stating numbers again.

## How well the AI sorts

Not measured yet: the key belongs to the owner. With `ANTHROPIC_API_KEY` in `server/.env`, `npm run measure-ai` asks about the 88 passages of `check.txt` with exactly the question that the server asks. It prints how often the AI alone, the AI where the rules are unsure, and both together are right, and what it cost. By the prices of January 2027 (0.10 USD for a million tokens in, 0.50 out) the whole run should stay below 0.15 USD, because no question can cost more than about 0.0017.

To keep in mind with the numbers: about eight of these passages, on food and family, were seen while the hints for the AI were written.

Milestone 8 is done when the numbers stand here.

## Decisions

By the owner, 2026-12-30: only Chinese reading passages; free rules first and Haiku only when they are unsure; the two roles with approval and a log; all sources in the table; draft translations only on request; all four kinds of customization (table, classifier, own fields, overview); besides articles only learners and Premium.

Limits chosen while planning, easy to change: 10,000 Chinese characters per article, PDFs up to 20 MB or 50 pages, 200 articles at once in bulk, a trial run over the newest 500 articles, the log for 12 months, an AI budget of 2 USD a month to start with.
