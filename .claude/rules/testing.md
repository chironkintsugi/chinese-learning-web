---
paths:
  - "tests/**"
  - "playwright.config.ts"
  - "vitest.config.ts"
---

# Tests

- `tests/unit/`: pure functions and content, in Node. `tests/e2e/`: what a person does, in Chrome.
- Import `test` and `expect` from `tests/e2e/fixtures.ts`. It replaces the voice, the speech recognizer and YouTube, and fails a test on any console error or warning. Fix the cause instead of filtering the message.
- Prepare data with `seed()` before `goto()`; read what was saved with `stored()`; set what the recognizer hears with `hear()`.
- Act like a person: `click()`, `fill()`, `press()`, real mouse movement for menus. Do not call `element.click()` in the page; it hid a real menu bug before.
- Wait for a visible result with `expect(…)`, not for a time. Prefer roles and labels to classes.
- Tests run in parallel and must not depend on each other, the date, or random order.
- Do not weaken a test to make it pass. If the behavior changed on purpose, say so.
- When fixing a bug, first write the test that fails.
