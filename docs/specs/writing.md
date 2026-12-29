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

**In the list of words of a set:** "Luyện viết" opens the practice of that set with "Viết chữ" chosen. The pencil of a word opens a dialog to try its characters, which counts neither as practice time nor for the review schedule.

**In the dictionary:** every entry has the same sheet, so any character can be found by pinyin or by meaning and then written.

Until December 2026 writing also had a page of its own, `/writing`, with a menu entry and a field for characters. It repeated what the vocabulary practice and the dictionary do, so it was removed; its old links lead there.

- Loading: the pad pulses. No connection: a message with "Thử lại". No data for a character: the pad says so and it can be skipped.
- Phone: drawing does not scroll the page. All buttons work by keyboard; the strokes need a pointer.

## Out of scope

Traditional characters as a course, free writing without checking, saving what was drawn, judging how beautiful it is.

## Data

No new saved fields. Ratings use the existing review schedule of a word, minutes the existing practice time, so sync and backups are unchanged.

## Interface

No menu entry: writing is part of "Luyện từ vựng". Components: `src/components/HanziPad.tsx`, `src/components/WriteWord.tsx`, `src/components/WritePad.tsx`.

## Open questions

280px is large enough for a finger: the owner tried it on a real phone in December 2026.
