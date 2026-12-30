# 0006: Articles in the database, sorted by rules first

**Status:** accepted; lessons written by staff followed in [0007](0007-lessons-in-the-database.md)

## Decision

- **Reading passages and their topics live in the database**, unlike lessons, vocabulary and transcripts, which stay in the code. Articles are added often and by people who do not program. Their ids are random and never reused, because progress refers to them.
- **Rules sort them into topics, and Claude Haiku 5.5 helps only when the rules are unsure**, chosen by the owner. Rules are free, work without a connection to anybody, and can say which words decided. The app has to be fully usable without a key.
- **Two fixed roles, editor and admin**, instead of permissions that can be combined freely. The rules for each route stay readable, and one test covers all of them.
- **Files are read in the browser.** The server keeps accepting only JSON up to 1 MB and never handles files of strangers.

## What was checked

A trial with a word list from the HSK vocabulary and `Intl.Segmenter`, on passages written for it, not on real articles:

| Passages | First suggestion right | Right one among the first | "Certain" was right |
|---|---|---|---|
| 23 with a clear topic | 19 | 21 (two) | 16 of 17 |
| 22 short or mixed | 14 | 19 (three) | 5 of 7 |

So rules alone are not enough for short texts. Editors always see three suggestions, the limit for "certain" has to be stricter than in the trial, and milestone 2 measured again on other passages: with stricter limits, "certain" was right for 39 of 42 and the right topic among three for 83 of 88 ([details](../specs/admin.md#how-well-the-rules-sort)). How well Haiku does is not known yet.

- Splitting by the longest known word cuts 发展中国家 in the wrong place. `Intl.Segmenter` does not, but splits 人工智能, so neighbors are joined afterwards.
- `unpdf` needs a newer Node than this project uses, so PDFs are read with `pdfjs-dist` directly. It needs its character maps for Chinese, which the app serves itself.

## Consequences

- Articles need the server. Without a connection the section for reading says so, while the rest of the app goes on working.
- A backup of the database now also protects content, not only accounts.
- The word list is generated from the vocabulary. New words change suggestions for new articles, never the topic of an existing one.
- Browser and server may split a text differently, because their versions of the segmenter differ. The result of the server counts.
