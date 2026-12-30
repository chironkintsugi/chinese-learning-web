---
name: add-content
description: Add or correct learning content - HSK vocabulary, lessons, transcripts, speaking scenarios or a new word game. Use when the user asks for more words, HSK3 or higher levels, new lessons or videos in the library, a transcript, a conversation topic, or another game.
argument-hint: "[what to add]"
---

# Add learning content

Request: $ARGUMENTS

`.claude/rules/content.md` applies. Look at existing entries first and match their level and style.

## Vocabulary: `src/vocab-data.ts` (levels 1 to 3), `src/vocab/` (above)

The standard is HSK 3.0, syllabus of November 2025; [the plan](../../../docs/specs/hsk-3.md) says how a level is written. `tests/data/hsk30.csv` lists which words belong to a level, and `npm test` compares.

One line per word: `word|pinyin|part of speech|meaning|emoji|example|translation`. The file header explains the letters for parts of speech. The emoji may be empty; no screen shows it at present.

- No word may appear twice, in any level. A word that the syllabus repeats stands in its lowest level, and the meaning names the other uses and readings.
- `# …` starts a topic of 10 to 25 words; its name needs a line in `src/i18n/zh.ts`, and `shared/topic-words.txt` has to say which topic of the reading passages its words speak for.
- When a new level takes a word from `FORMER`, move its line there.
- After a change in `src/vocab/` run `npm test -- -u`: it writes `src/vocab-data-index.ts` and `shared/src/topic-words.ts`. If the number of words changes, correct `docs/product.md`. Never publish part of a level as if it were complete.
- For large amounts work in groups of about 50 and run `npm test` after each.

## Lesson: `src/lessons.ts`

Append `[hsk, minutes, characters, emoji, title, youtubeId?]` to the end of a category. A new category goes at the end of `CATEGORIES` with a unique slug; category titles need Chinese text only if `npm test` asks for it.

## Transcript: `src/transcripts.ts`

Key = lesson id, rows `[characters, pinyin with one space between syllables, meaning, start?, end?]`. For a lesson with a `youtubeId`, every sentence needs start and end in seconds, or the app reads it out instead of playing the video. Never invent times; ask the user for the subtitles. Do not reorder sentences of an existing transcript.

After changing lessons or transcripts, `npm test -- -u` writes `shared/src/built-in-lessons.ts`, from which the server knows them.

## Scenario: `src/scenarios.ts`

Four turns as in the existing ones. The partner's lines must make sense whatever the learner answers. Each turn has a meaning, hints and a `sample` answer that uses the hints. `title`, `context` and `role` are interface text and need Chinese.

## Game: `src/games/`

1. A component taking `GameProps`: it receives `words` and calls `onEnd({ score, summary, missed })` once.
2. Register it in `src/games/index.ts` with a permanent `id` and its rules in `how`; add artwork in `src/games/Art.tsx`.
3. It must work with mouse, touch and keyboard, with a set of about 20 words, and must stop its timers when closed.
4. Add a test to `tests/e2e/games.spec.ts` and the path to `tests/e2e/pages.spec.ts`.

## Finish

Run `npm test`, open the new content in the app once, and tell the user which entries deserve a look by a fluent speaker.
