# Lessons for dictation and shadowing in the admin area

**Status:** approved by the owner on 2026-12-30, all four milestones are built. It comes before milestone 4 and the following ones of [admin.md](admin.md).

## Problem and goal

The lessons for dictation and shadowing are part of the source code: `src/lessons.ts` lists 65 in 13 categories, `src/transcripts.ts` has the sentences of 14. The other 51 say "Sắp có", and no lesson has a real video yet: the voice of the device reads the sentences. Adding or correcting one means changing code and releasing the app.

With this feature an editor pastes a YouTube link and subtitles, corrects sentences, pinyin, translation and times, and tries the lesson. An admin publishes it, and learners find it in the libraries for dictation and shadowing without a release.

## Behavior

### The way of a lesson

1. **New lesson:** paste a YouTube link, or go on without one; the voice of the device then reads the sentences, as today.
2. **Sentences:** paste the subtitles or open a `.srt`, `.vtt` or `.txt` file. The app reads the times, splits into sentences and adds pinyin.
3. **Translation:** a Vietnamese line below the Chinese one, or a second file with Vietnamese subtitles, whose lines go to the sentences with the most time in common. Lines that fit nowhere are named, not dropped in silence.
4. **Correct:** characters, pinyin, translation, start and end of each sentence.
5. **About the lesson:** title, short Chinese words for the cover, emoji, category, HSK level (suggested as for articles), source and the right to use it. The length comes from the last sentence.
6. **Try it:** dictation and shadowing open with the draft, exactly as learners would see it. Nothing of it counts as practice.
7. **Submit and publish.**

The app cannot fetch subtitles from YouTube by itself: YouTube hands them out only to the owner of a video. The page says so and explains where to copy a transcript.

| State | Meaning |
|---|---|
| Bản nháp | being written |
| Chờ duyệt | submitted. The editor can take it back and only then change it; an admin may correct it, and it goes on waiting |
| Đã xuất bản | visible to learners. Changes stay invisible until an admin publishes them too |
| Đã ẩn | no longer visible; everything is kept. Showing it again brings back the version that was published |

Editors write and submit their own lessons and read all of them. Admins change, publish and hide all, and delete those that were never published. An admin always publishes the version they have read: if it has changed meanwhile, the page says so.

**A lesson can be submitted when** it has a title, a category, a level, sentences with matching pinyin, a source and the right to use it, and, with a video, a start and an end for every sentence in ascending order. A missing translation is pointed out but does not stop it.

### After publishing, sentences keep their places

Scores are saved by the position of a sentence. If one were added or removed, the scores of all learners would move to the wrong sentences. So after the first publication, text, pinyin, translation and times can still be corrected, but sentences can no longer be added, removed, joined, split or reordered. The server refuses it too. It compares the number of sentences and whether one now stands in a place that belonged to another; a sentence that is rewritten in its place looks like a correction, which only the person who writes can judge. Whoever needs more makes a copy as a new lesson ("Tạo bản sao") and hides the old one.

### Times

Subtitles of YouTube often cut a sentence in two or are a little late. For each sentence the page offers: play it, "start here" and "end here" at the place where the video stands, 0.1 seconds earlier or later, join with the next one, split at the cursor. All of it works by keyboard. Overlapping times are marked.

The tools stand beside the video, stay in sight while the sentences scroll, and work on the sentence that was chosen last. Without a video only listening, joining and splitting are offered. On phones the video scrolls away and goes on playing.

- **Characters** can be corrected in the view by sentence too. Those that stay keep their pinyin, also where it was corrected; new ones get theirs. An empty sentence can be removed.
- **Joining** puts characters, pinyin, translation and times together. **Splitting** shares the time out by the number of characters, moves marks such as 。 to the sentence that they end, and splits the translation if it has two sentences; otherwise it stays with the first.
- **A new start takes the end of the sentence above along** if the two touched, as in transcripts that name only the start. A new end never moves the next start, because the silence between two sentences would be lost.
- **Undo and redo** cover everything about the sentences, also a file that was opened, for as long as the page is open. Title, category and source are not part of it.
- **Keys:** `Alt+L` listen, `Alt+K` stop or go on, `Alt+↑` `Alt+↓` other sentence, `Alt+[` `Alt+]` starts or ends here, `Alt+,` `Alt+.` start 0.1 seconds earlier or later (with Shift: the end), `Alt+J` join, `Enter` split, `Ctrl+Z` `Ctrl+Y` undo and redo. They do not reach the page while the video itself has the focus.

### For learners

- Published lessons stand among the built-in ones in `/dictation`, `/shadowing`, `/topics/:slug`, on the home page and in the suggestions for the next step. "Bài học mới" shows the newest first.
- Favorites, scores, practice time, XP and streak work as for the other lessons. Lesson ids are already plain text in sync, so the protocol stays as it is.
- A hidden lesson disappears from the lists. Its scores are kept and count again when it comes back.
- The page of the lesson and the practice screens name its source.
- The levels 7 to 9 are one, "HSK 7-9". The libraries offer it as a filter only while there is such a lesson.
- A page that is open asks for the list again when somebody comes back to it after 10 minutes. A lesson that is being practiced does not change under the learner.

### Built-in lessons

They stay in the code and are the start of the library, also on the start page for visitors. They stand in the list of the admin area too, under "Có sẵn", which says how many are still "Sắp có". Whoever changes one creates a row with the same id, which replaces the built-in one. So the 51 lessons that say "Sắp có" can be filled in, and a mistake can be corrected without a release. For the 14 that have sentences, the rule about their places counts from the start, and "Khôi phục" returns to what the app ships.

- **Who:** an editor may start with any that nobody has changed yet and is then its author; restoring is for admins.
- **Restoring** deletes what staff wrote, after a question. It is possible for the 14 at any time, because their sentences have the same places, and for the others until they are published. After that they can be hidden, and learners see "Sắp có" again.
- **The 14 cannot be hidden**, only restored: visitors and learners without a connection have them anyway.
- **"Bài học mới"** shows one that was filled in, but not one that was only corrected.

### Cases

| Case | What happens |
|---|---|
| The video does not exist, is private, or may not be shown on other sites | the page says so when the link is pasted and offers to go on without a video; after publishing, the voice of the device takes over, as today |
| The same video is already in another lesson | pointed out, with a link; still allowed |
| Subtitles without times | the video cannot be used by sentence until each has its times; the page says so |
| No Chinese in the file, or an unknown encoding | the same messages as for articles |
| No connection while writing | what was typed stays in the browser, as for articles |
| Two people change the same lesson | the second one is told and chooses, as for articles |
| Learner without a connection | built-in lessons work, a corrected one that was not opened before as the app ships it; of the others those opened before on this device, the rest say that they need a connection |
| A tab from before the update | does not know the new lessons and leaves out their scores in its counts; nothing is lost |
| Unknown or hidden id in the address | "Không tìm thấy bài học" |
| Free plan | no limit; the limit of 3 videos is only for own ones |
| Phone | list and corrections work; setting times is meant for a computer but stays possible |

## Rights

A YouTube video may be shown in YouTube's own player if its owner allows that. Its subtitles and their translation are somebody's text, though, and a link is not a permission. Each lesson therefore needs a source and one of the three rights that articles have: own text, permission, open license. The rule in `.claude/rules/content.md` not to copy subtitles stays; it gets the exception of a text for which such a right is noted.

## Out of scope

- Uploading audio or video files. The server accepts only JSON up to 1 MB and keeps no files.
- Fetching or recognizing subtitles automatically, translating with AI.
- New categories, or renaming those in the code.
- Setting a time for publishing, returning a lesson with a note, going back to an earlier version. Milestone 5 of [admin.md](admin.md) plans them for articles and can add them here.
- Changing videos that learners added themselves; nobody else sees them.

## Data

One new table, nothing that exists changes. Learners' data keeps its shape.

| Column of `lessons` | Holds |
|---|---|
| `id` text | random for a new lesson; for a changed built-in one its id, such as `animation-2` |
| `version` | goes up with each change; who sends an older one is refused. A changed built-in lesson starts with a number made from the time, because browsers keep sentences by version and it may be restored and changed again |
| `title`, `cover`, `emoji`, `category`, `level`, `level_by`, `youtube_id`, `sentences` jsonb with times, `length`, `source`, `source_url`, `rights` | the working copy, in columns as for `articles` |
| `submitted_version` | null, or the version that waits for an admin |
| `published` jsonb, `published_sentences` jsonb, `published_version`, `published_at` | what learners see: about the lesson, its sentences, which version that is, and when it was published first |
| `hidden` | taken away from learners |
| `author_id`, `editor_id`, `created_at`, `updated_at` | as for `articles` |

The state follows from these columns and is not saved a second time. Actions go into `audit_log`, without titles.

| Endpoint | For | Purpose |
|---|---|---|
| `GET /api/lessons` | signed in | published lessons without sentences: title, cover, category, level, minutes, number of sentences, version |
| `GET /api/lessons/:id?v=` | signed in | the sentences. An address with a version never changes its answer, so the browser may keep it |
| `/api/admin/lessons`, `/api/admin/lessons/:id` | staff | list, read, save, delete, as for articles; deleting a changed built-in lesson restores it |
| `POST /api/admin/lessons/:id/submit`, `…/publish`, `…/hide` | staff | submitting for editors (`DELETE` takes it back), the rest for admins. Submitting and publishing name the version that was read; hiding concerns the lesson as a whole and does not |

Learners never receive a draft, a name of staff or a lesson that waits. A test checks this.

**In the web app** the list and the number of sentences are known first, and the sentences are fetched when a lesson is opened. The list is kept in `clw:lessons`, so that it shows without a connection. Sentences are not saved in `localStorage`, whose room the progress needs; the browser keeps the answers of the server. [architecture.md](../architecture.md#published-lessons) describes how. The examples in the dictionary stay with the built-in lessons.

## Interface

| Screen | Route | Milestone |
|---|---|---|
| Lessons: all, mine, waiting, built-in; what is not saved yet | `/admin/lessons` | 1, 4 |
| Writing: video and sentences at the left; category, level, source and what is missing at the right | `/admin/lessons/:id` | 1, 3 |
| Trying a draft | `/admin/lessons/:id/try` | 1 |

A new group "Bài nghe" in the menu of the admin area, above "Bài đọc".

Reused: `parseCues()` and `pinyinOf()` in `src/custom.ts`, `usePlayer()` in `src/player.ts`, the practice screens, and from the articles the list, the field for each sentence, drafts in the browser, the dialog for two versions, the level suggestion, the list of what is missing, and the log. What both need moves to shared files instead of being copied.

## Milestones

Each fits one chat and leaves the app working. Start with: "Implement milestone N of docs/specs/lessons.md".

| # | Milestone | Status |
|---|---|---|
| 1 | Writing and trying | done |
| 2 | Publishing, and the lessons for learners | done |
| 3 | Times, joining and splitting | done |
| 4 | Built-in lessons | done |

1. **Writing and trying.** Table, endpoints for staff, list, editor with link, subtitles, translation from a second file, trial. **Done when:** a real `.srt` with a second one in Vietnamese ends up in the right places; two people do not overwrite each other; nothing typed is lost without a connection; trying a draft changes no score, minute or streak.
2. **Publishing, and the lessons for learners.** **Done when:** a published lesson appears in both libraries without a release; learners never receive a draft; the server refuses to change the number of sentences after publishing; scores of a new lesson show on a second device; the app still starts and practices built-in lessons when the server cannot be reached; old saves and backups still load.
3. **Times, joining and splitting.** **Done when:** a transcript copied from YouTube, with a start only to the second and sentences cut in two, can be turned into a clean lesson by keyboard alone; every change can be undone.
4. **Built-in lessons.** **Done when:** one of the 51 can be filled in under its old id; one of the 14 can be corrected and restored; favorites and scores of both stay where they were.

Decision record: [0007](../decisions/0007-lessons-in-the-database.md).

## Risks

- Whether a real video plays to the right moment can only be tried with real videos; the tests use a replaced player. The owner tries it after milestones 1 and 3.
- Milestone 2 touches the screens that everybody uses. That is why it comes alone, with the whole browser suite before it is merged.
- A video can disappear from YouTube at any time. The lesson then goes on with the voice of the device.

## Decided

By the owner, 2026-12-30, with the approval of the plan: every lesson needs one of the three rights (own text, permission, open license); no own sound files; the 13 categories are enough to start with.
