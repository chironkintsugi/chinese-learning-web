---
name: verify
description: Check a change properly before calling it done - pick the right tests, run them, and look at the page in the themes, sizes and languages that matter. Use after any change to the interface or behavior, and when the user asks to test or check something.
---

# Verify a change

1. **Fast checks:** `npm run check`.
2. **Browser tests** for what changed, not all of them:

| Changed | Run |
|---|---|
| dictation, shadowing, `src/player.ts`, `src/speech.ts` | `npx playwright test practice speaking` |
| vocabulary, word lists, `src/srs.ts` | `npx playwright test vocab` |
| games | `npx playwright test games` |
| dictionary, videos, plans, ranking, statistics | `npx playwright test library` |
| profile, menu, language, themes | `npx playwright test account` |
| `src/admin/` | `npx playwright test admin`, `npx playwright test pages -g admin` |
| any page or CSS | `npx playwright test pages` |
| `src/store.tsx`, `src/sync.ts` | `npx playwright test sync vocab practice` |
| `src/i18n/`, `src/App.tsx` | `npx playwright test pages account` |
| shared components, dependencies | `npx playwright test pages` and the files of the pages that use them |

   **All of them, `npm run test:e2e`,** take more than 10 minutes. Run them once, right before a branch is merged into `main`, and run nothing heavy next to them. Tests that ran out of time: read the error, then `npx playwright test --last-failed --workers=1`. If you change something because of the result, repeat the tests of that part. Until that run, say in the report that the whole suite is still to come.

3. **Look at it.** Copy `screenshot.example.mjs` from this skill's folder to a temporary file, set the page and steps, and run it from the project folder while `npm run dev` is running. Open the pictures and compare them with a similar page: alignment, spacing, cut-off text, contrast, hover, open dialogs and menus. Needed at least: Dark at 1536px, Light at 1536px, Dark at 375px, and Chinese if text changed.
4. **Try to break it:** use it like a person in a hurry. Type fast, click twice, press Escape, reload halfway, go back.
5. **Report** what was checked with which result. Real microphones, real speech recognition and real YouTube playback are simulated in tests; if the change concerns them, ask the user to try it.

Stop the dev server only if you started it. Delete temporary files.
