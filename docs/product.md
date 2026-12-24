# Product

A Chinese learning app for Vietnamese speakers. Interface in Vietnamese or Chinese; word meanings and sentence translations are always Vietnamese.

## Features

| Feature | Route | Page |
|---|---|---|
| Home: weekly check-in, progress, suggestions | `/` | `src/pages/Home.tsx` |
| Dictation: hear a sentence, type characters or pinyin | `/dictation`, `/dictation/:id` | `src/pages/PracticeLibrary.tsx`, `src/pages/PracticePage.tsx` |
| Shadowing: record yourself, get a score | `/shadowing`, `/shadowing/:id` | the same two pages |
| Speaking: scripted conversations, own scenarios | `/luyen-noi`, `/luyen-noi/:id` | `src/pages/Speaking.tsx`, `src/pages/Talk.tsx` |
| Vocabulary by HSK level | `/tu-vung`, `/tu-vung/:slug` | `src/pages/Vocabulary.tsx`, `src/pages/VocabLevel.tsx` |
| Practice a set (`hsk-1-3`, `on-tap` = due today, `ds-<list id>`) | `/tu-vung/:key/luyen` | `src/pages/VocabPractice.tsx` |
| Learned words | `/tu-vung/da-hoc` | `src/pages/LearnedWords.tsx` |
| Games (`?bo=hsk-1-2` picks a set) | `/tro-choi`, `/tro-choi/:game` | `src/pages/Games.tsx`, `src/pages/GamePage.tsx` |
| My videos | `/video` | `src/pages/Videos.tsx` |
| Word lists | `/danh-sach-tu`, `/danh-sach-tu/:id` | `src/pages/WordLists.tsx` |
| Dictionary (`?q=`) | `/tu-dien` | `src/pages/Dictionary.tsx` |
| Leaderboard | `/xep-hang` | `src/pages/LeaderboardPage.tsx` |
| Statistics | `/thong-ke` | `src/pages/Stats.tsx` |
| Plans | `/premium` | `src/pages/Billing.tsx` |
| Profile, backup, erase | `/ho-so` | `src/pages/ProfilePage.tsx` |
| Lesson details, category, changelog | `/bai-hoc/:id`, `/chu-de/:slug`, `/nhat-ky` | `src/pages/LessonPage.tsx`, `src/pages/CategoryPage.tsx`, `src/pages/Changelog.tsx` |

Paths are Vietnamese without accents, in kebab-case.

## Rules

- XP: 10 per check-in, 2 per practice minute, 100 per level.
- A sentence passes at 60 or above.
- A word counts as mastered when its review interval reaches 21 days.
- Free plan: 50 saved words, 3 videos. Premium removes both limits.

## Real, sample, missing

Say plainly in the interface when something is not real. Never present sample data as real.

| Part | Status |
|---|---|
| Practice, scoring, review schedule, statistics, lists, dictionary | real, stored in the browser |
| Other people on the leaderboard | sample data in `src/data.ts`; only your own row is real |
| Premium | a local trial; no payment is taken and the screen says so. 80,000đ and 600,000đ are sample prices |
| "Từ điển AI", speaking partner | no AI: a dictionary file and written scripts |
| Accounts | none; "sign out" only hides the app, the data stays |
| HSK 1–2 | 150 + 151 words. HSK 3–6 show "Sắp có" |
| Transcripts | only some lessons have one; `src/transcripts.ts` lists them |
| `/cong-dong`, `/gop-y` | placeholder pages |

Known limits: speech recognition and the microphone have been tested with simulated input only; recognition needs a supporting browser and a network connection.
