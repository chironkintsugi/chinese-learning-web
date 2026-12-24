---
paths:
  - "src/**/*.tsx"
---

# React code

- Function components with a default export, one page per file in `src/pages/`. Small helpers used once stay in the same file.
- Read and change saved data only through `useStore()`. Use local `useState` for everything that need not survive a reload.
- State others may link to (search text, chosen set) goes in the URL. For text fields keep local state and update the URL with a delay; an input controlled by the URL drops letters.
- An unknown id in a route renders `<ComingSoon title="…" missing />`, not an empty page or a crash.
- Dialogs use `src/components/Modal.tsx`. Do not build overlays by hand.
- `react-hooks/exhaustive-deps` is an error. Fix the cause; do not silence it. Destructure stable functions from custom hooks so they can be listed.
- Clean up timers, listeners, speech, recordings and players in the effect's return. StrictMode runs effects twice in development.
- Keyboard shortcuts must not fire while typing in a field or together with Ctrl, Alt or Meta, and must ignore `event.repeat` where repeating does harm.
- Use `<button>` for actions and `<Link>` for navigation, never a clickable `<div>`. Icon buttons have an `aria-label`.
- Chinese text gets `lang="zh-CN"`, so that the right font and voice are used.
