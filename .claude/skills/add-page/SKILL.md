---
name: add-page
description: Add a new screen or route to the web app with menu entry, translation, styles and tests. Use when the user asks for a new page, screen or section with its own address, or wants a "coming soon" page to become real.
argument-hint: "[page name or purpose]"
---

# Add a page

Page: $ARGUMENTS

1. Read `docs/design-system.md` and `src/pages/WordLists.tsx`, the model for list, detail, dialog, empty and not-found states.
2. Create `src/pages/<Name>.tsx`. Its root element is `<div className="mid">`, `<div className="wide …">` or a fragment for the normal width. One `<h1>`.
3. Add the route in `src/App.tsx`: English, in kebab-case, like its query parameters. Replacing a placeholder keeps its path.
4. If it belongs in the menu, add it to `NAV` in `src/data.ts`. Otherwise link it from the page where people would look for it.
5. New saved data: follow `.claude/rules/state.md`.
6. Put styles in the stylesheet of that area, scoped by a page class. Reuse existing classes first.
7. Add the Chinese text to `src/i18n/zh.ts`.
8. Tests: add the path to `PAGES` in `tests/e2e/pages.spec.ts` (checks 375px and translation), and write one test of the main flow in the matching spec file.
9. Add the page to the table in `docs/product.md`.
   A page of the admin area goes into `src/admin/` instead: route in `src/admin/AdminPages.tsx`, menu in `src/admin/nav.ts`, path in `ADMIN` in `tests/e2e/pages.spec.ts`.
10. Use the `verify` skill.
