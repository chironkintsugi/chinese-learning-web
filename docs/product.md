# Product

A Chinese learning app for Vietnamese speakers. Interface in Vietnamese or Chinese; word meanings and sentence translations are always Vietnamese.

## Features

| Feature | Route | Page |
|---|---|---|
| Start page: shown at `/` to everybody who is not signed in; all other pages lead to signing in | `/` | `src/pages/Landing.tsx` |
| Home: what to learn next (`src/next-step.ts`), weekly check-in, progress; a newcomer sees a guide instead of the numbers | `/` | `src/pages/Home.tsx` |
| Dictation: hear a sentence, type characters or pinyin; ends with a summary and practice of the sentences not passed | `/dictation`, `/dictation/:id` | `src/pages/PracticeLibrary.tsx`, `src/pages/PracticePage.tsx` |
| Shadowing: record yourself, get a score; same summary | `/shadowing`, `/shadowing/:id` | the same two pages |
| Speaking: scripted conversations, own scenarios | `/speaking`, `/speaking/:id` | `src/pages/Speaking.tsx`, `src/pages/Talk.tsx` |
| Vocabulary by HSK level | `/vocabulary`, `/vocabulary/:slug` | `src/pages/Vocabulary.tsx`, `src/pages/VocabLevel.tsx` |
| Practice a set (`hsk-1-3`, `review` = due today, `list-<list id>`); `?mode=write` picks a mode | `/vocabulary/:key/practice` | `src/pages/VocabPractice.tsx` |
| Words of a set (`hsk-1-3`) or a whole level (`hsk-1`), with how well each is known | `/vocabulary/:key/words` | `src/pages/SetWords.tsx` |
| Learned words | `/vocabulary/learned` | `src/pages/LearnedWords.tsx` |
| Games (`?set=hsk-1-2` picks a set) | `/games`, `/games/:game` | `src/pages/Games.tsx`, `src/pages/GamePage.tsx` |
| My videos | `/video` | `src/pages/Videos.tsx` |
| Reading: articles by topic, level and title (`?topic=`, `?hsk=`, `?q=`) and by whether they were read (`?read=yes`, `no`), with pinyin, translation, the meaning of a tapped word and the voice of the device; an article is marked as read by hand | `/reading`, `/reading/:id` | `src/pages/ReadingLibrary.tsx`, `src/pages/ReadingPage.tsx` |
| Word lists | `/word-lists`, `/word-lists/:id` | `src/pages/WordLists.tsx` |
| Dictionary, from Chinese (characters or pinyin) or from Vietnamese, with the strokes of each character (`?q=`, `?from=vi`) | `/dictionary` | `src/pages/Dictionary.tsx` |
| Leaderboard | `/leaderboard` | `src/pages/LeaderboardPage.tsx` |
| Statistics | `/stats` | `src/pages/Stats.tsx` |
| Plans | `/premium` | `src/pages/Billing.tsx` |
| Profile, sync state, ways to sign in, password, sign out everywhere, delete account, backup, erase | `/profile` | `src/pages/ProfilePage.tsx` |
| Sign in, register, with a password or Google | `/login`, `/register` | `src/pages/SignIn.tsx` |
| Set a new password with a code from the email; also reachable while signed in | `/reset-password` | `src/pages/ResetPassword.tsx` |
| Admin area, for people with a role: overview, lessons, articles, uploading many articles, topics, classifier, team, log; opened from the account menu | `/admin`, `/admin/lessons`, `/admin/lessons/:id`, `/admin/lessons/:id/try`, `/admin/articles`, `/admin/articles/:id`, `/admin/import`, `/admin/topics`, `/admin/topics/:slug`, `/admin/classifier`, `/admin/team`, `/admin/log` | `src/admin/` |
| Lesson details, category, changelog | `/lessons/:id`, `/topics/:slug`, `/changelog` | `src/pages/LessonPage.tsx`, `src/pages/CategoryPage.tsx`, `src/pages/Changelog.tsx` |

Paths are Vietnamese without accents, in kebab-case.

## Rules

- XP: 10 per check-in, 2 per practice minute, 100 per level.
- Reading time counts as practice while the article is in sight and the learner has done something in the last two minutes; less than 10 seconds do not count.
- Streak: a day counts when anything was practiced or when the learner checked in.
- A sentence passes at 60 or above.
- A word counts as mastered when its review interval reaches 21 days.
- A word practiced before its day keeps its schedule; only "Lại" (forgotten) resets it.
- Writing a word in vocabulary practice suggests a rating from the mistakes; the learner decides. The sheet that the pencil in the list of words opens, and the one in the dictionary, count neither as practice time nor for the review schedule. Writing has no page of its own: links to the former `/writing` lead to the dictionary (`?q=`), to writing that set (`?set=`) or to the vocabulary. "Hỗn hợp" leaves writing out, because it takes much longer than the other modes.
- A conversation left in the middle is saved to the history once the learner has answered.
- Adding a video again keeps its subtitles unless new ones are given.
- Free plan: 50 saved words, 3 videos. Premium removes both limits.

## Real, sample, missing

Say plainly in the interface when something is not real. Never present sample data as real.

| Part | Status |
|---|---|
| Practice, scoring, review schedule, statistics, lists, dictionary | real, stored in the browser and synced with the account |
| Other people on the leaderboard | sample data in `src/data.ts`; only your own row is real |
| Premium | a local trial, only in this browser; no payment is taken and the screen says so. 80,000đ and 600,000đ are sample prices |
| Dictionary, speaking partner for learners | no AI: a dictionary file and written scripts |
| Accounts | real when the server runs. Progress syncs between devices; signing out removes it from the browser. Erasing and restoring a backup apply to the account and all devices. Registering needs a code from the email. A lost password is replaced with a code from the email, which signs out all other devices. Google is offered only if the server is set up for it. Name and picture are saved in the account and show on every device; the name from Google is shown until another one is saved. The email cannot be changed |
| Vocabulary | HSK 3.0, syllabus of November 2025: level 1 with 300, level 2 with 197, level 3 with 491, level 4 with 990, level 5 with 1,579, level 6 with 1,777 and levels 7–9 with 5,562 words. Meanings and examples were written with AI; the owner has read levels 1 to 3 and agreed, levels 4 to 9 were compared with the dictionary, checked by tests, and 466 of their entries reviewed by a second AI (Gemini), somebody fluent in Chinese has read none |
| Strokes for writing | real data of Make Me a Hanzi: about 9,500 characters, among them all of the HSK words. A character without data says so |
| HSK levels of lessons and conversations | estimates, made for the older HSK |
| Transcripts | only some built-in lessons have one; `src/transcripts.ts` lists them. Published lessons always have one, also those that staff filled in under a built-in id. Home shows only those; the libraries and topics show the others as "Sắp có" on request (`?soon=1`) or when the learner marked them |
| Admin area | team, log, topics, classifier and writing lessons and articles are real. Lessons can be tried, submitted, published and hidden, built-in ones can also be filled in, corrected and restored, and learners find the published ones in the libraries. Articles are submitted, returned with a note, published at once or at a time, and archived; learners read the published ones under `/reading`, which is empty until there are some. Many articles can be uploaded at once from `.txt`, `.md`, `.docx`, PDF and CSV files and from links, with a preview and undo; text in scanned pages is not read. If the server has a key for Claude, it suggests a topic where counting words is not enough and drafts missing translations, within a monthly budget; drafts are marked until somebody has looked at them. Without a key nothing of it is shown. Looking after learners is planned ([articles](specs/admin.md), [lessons](specs/lessons.md)), and the overview names it |
| `/community`, `/feedback` | placeholder pages; nothing in the app links to them until they are real |

Known limits: writing works with a finger on a real phone, tried by the owner in December 2026 on one device, while the automatic tests use a simulated mouse; speech recognition and the microphone have been tested with simulated input only; recognition needs a supporting browser and a network connection. Words and sentences are read by the voice of the device, so the sound differs, and a male voice is not available everywhere; [recordings of our own](decisions/0004-voices.md) are planned.
