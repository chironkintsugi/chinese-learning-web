# Writing characters

**Status:** done

## Problem and goal

Learners could read, hear and type words but not practice writing them by hand. Now they can see the order of the strokes and write each character, with every stroke checked.

## Behavior

**In vocabulary practice** ("Viết chữ"): the card shows meaning, pinyin and sound. The learner writes the characters of the word one after the other.

- A new word shows a faint character to trace; a word that was practiced before does not. "Hiện chữ mờ" switches it.
- After three misses on a stroke the pad shows where it goes. "Xem thứ tự nét" plays all strokes, "Viết lại" starts the character again.
- When the word is written, the answer appears with a suggested rating: "Tốt" with few mistakes and no help, otherwise "Khó", and "Lại" after "Hiện đáp án". The learner decides.
- "Hỗn hợp" does not include writing.

**On the page `/writing`:** pick a set or type any characters (50 at most), then go through them freely. It counts as practice time and does not change the review schedule.

- Loading: the pad pulses. No connection: a message with "Thử lại". No data for a character: the pad says so and it can be skipped.
- Phone: drawing does not scroll the page. All buttons work by keyboard; the strokes need a pointer.

## Out of scope

Traditional characters as a course, free writing without checking, saving what was drawn, judging how beautiful it is.

## Data

No new saved fields. Ratings use the existing review schedule of a word, minutes the existing practice time, so sync and backups are unchanged.

## Interface

Menu entry "Luyện viết" in the group "Luyện tập"; the word list of a set links to the page for each word. Components: `src/components/HanziPad.tsx`, `src/components/WriteWord.tsx`, `src/components/SetPicker.tsx`.

## Open questions

280px is large enough for a finger: the owner tried it on a real phone in December 2026.
