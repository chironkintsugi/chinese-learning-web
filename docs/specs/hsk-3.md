# Vocabulary of HSK 3.0

**Status:** approved; milestones 1 to 3 done, levels 1 to 3 read by the owner on 27 December 2026; the words of milestones 4 to 7 are written, and a second AI (Gemini) reviewed the marked entries and samples: 4 remarks on 250 random entries; the owner has not read them

## Problem and goal

The app taught 301 words of the older HSK. Since 13 December 2026 the regular exam follows HSK 3.0, syllabus of November 2025 (not the list of 2021 that many sites still call HSK 3.0). In the end the app teaches every word of the syllabus, levels 1 to 9, with pinyin, part of speech, Vietnamese meaning, example and translation.

## Rules

- **Source:** word, level, pinyin and part of speech come from [aixwork/hsk-3.0-word-list](https://github.com/aixwork/hsk-3.0-word-list) (CC BY 4.0), compared with [chelsea6502/hsk-2025-data](https://github.com/chelsea6502/hsk-2025-data). `tests/data/hsk30.csv` is the copy that the tests use. On 27 December 2026 all 11,000 entries were compared with the [official syllabus](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf) (PDF, linked from [chinesetest.cn](https://www.chinesetest.cn/news/51336883)): level, word, pinyin and part of speech match. Meanings and examples are written for this app, never copied.
- **The id stays the word itself,** so progress, lists and backups keep working.
- **Repeated words** (花 flower and to spend, 还 hái and huán) stand once, in the lowest level, and the meaning names the other uses. The 11,000 entries become 10,896 words. The app shows the real number.
- **A level opens only when it is complete.** Until then it says "Sắp có" with the size of the syllabus.
- **Words that no level teaches any more** stay in `FORMER` in `src/vocab-data.ts` and can still be reviewed.
- **Sets follow topics** of 10 to 25 words. Set numbers are not saved anywhere, so they may change.
- Levels 7, 8 and 9 share one list, as in the syllabus.

## Milestones

| # | What | Words to write |
|---|---|---|
| 1 | Levels 1 and 2, topics, HSK 3.0 in the interface | 215 |
| 2 | Level 3 | 486 |
| 3 | Room for much data: from level 4 on a file per level, loaded when needed; a small index of words; pages that cope with hundreds of sets | |
| 4 | Level 4 | 990 |
| 5 | Level 5 | 1,575 |
| 6 | Level 6 | 1,777 |
| 7 | Levels 7–9 | 5,562 |
| 8 | HSK labels of lessons and conversations, measured with the new list | |

**Done when,** for each level: it matches the list, the tests in `tests/unit/content.test.ts` pass, and the owner has read it.

**Milestone 3 is done when** the first download does not grow with a new level, and everything works with 11,000 words and 11,000 cards, also after a failed download.

## How a level is written

1. By topic, about 50 words at a time, with `npm test` after each group. The tests check completeness, pinyin, that examples contain the word, differ, and use no harder words.
2. A second reading compares the meanings with `public/cvdict.txt` and marks what is uncertain.
3. The owner gets a spreadsheet, uncertain entries first. Levels 1 to 3 are read completely, later ones by marked entries and samples. `docs/product.md` says which level was read how. From level 5 on somebody fluent should look at it too.

## Out of scope

Grammar, handwriting and mock exams of HSK 3.0; new listening lessons; a button to report a word; keeping the older HSK next to the new one.
