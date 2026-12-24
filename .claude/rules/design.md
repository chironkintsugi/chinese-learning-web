---
paths:
  - "src/**/*.css"
  - "src/components/**/*.tsx"
  - "src/pages/**/*.tsx"
  - "src/games/**/*.tsx"
---

# Appearance

Read `docs/design-system.md` before adding a component, a page or more than a few CSS rules.

- Colors only through tokens from `src/theme.css`. Exceptions: `#fff` on solid green or orange, and artwork on covers. A new token needs a dark and a light value.
- Reuse `.btn`, `.icon-btn`, `.tile`, `.pills`, `.segmented`, `.nothing`, `.tag-hsk`, `.row` and similar before adding a class.
- Class names are global: search every CSS file first and scope new rules with the page's class.
- Put rules in the stylesheet of that area, and responsive rules in its existing `@media` blocks (1180, 900, 700, 560).
- No sideways scrolling at 375px. Long names wrap or get `.clip`; flex children that hold text need `min-width: 0`.
- Hover effects need a touch alternative.
- Look at the result in Dark and Light, at desktop and phone width.
