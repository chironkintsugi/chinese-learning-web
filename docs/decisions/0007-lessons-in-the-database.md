# 0007: New lessons in the database, built-in ones in the code

**Status:** accepted. Changes the part of [0006](0006-articles-in-the-database.md) that says lessons and transcripts stay in the code.

## Decision

- **Lessons for dictation and shadowing that staff write live in the database**, for the same reason as articles: whoever adds them does not program, and a new lesson must not need a release. Those that ship with the app stay in `src/lessons.ts` and `src/transcripts.ts`, so that it starts and can be tried without the server.
- **A table of their own instead of one for articles and lessons.** A lesson has a video, times and a category; an article has topics, evidence and paragraphs. What the two share is code: `server/src/admin/writing.ts`, `src/admin/use-writing.ts` and `src/admin/Writing.tsx`.
- **The id is text, not a uuid.** A changed built-in lesson keeps its id, such as `animation-2`, because scores refer to it. Its row replaces the built-in one, and deleting the row restores it.
- **Every lesson names its source and one of three rights:** own text, permission, open license. Chosen by the owner; subtitles of other channels are not used without one.
- **No sound files.** Without a video the voice of the device reads the sentences, as before. The server keeps accepting only JSON.

## Consequences

- Scores are saved by the position of a sentence. After publishing, sentences can be corrected but not added, removed or reordered; the server refuses it.
- Subtitles have to be brought by a person: YouTube hands them out only to the owner of a video.
- Trying a draft uses the real practice screens inside `TrialStore` (`src/store.tsx`), which keeps scores and minutes away from the learner's data. New state that practice writes has to be added there too.
