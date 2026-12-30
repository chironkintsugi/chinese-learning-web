# Design system

The look: quiet, dark first, almost colorless. Gray surfaces and thin borders do the structure; color marks meaning. Plain CSS with global class names, no CSS framework. Copy an existing page before inventing a new pattern.

## Color

All colors come from tokens in `src/theme.css`. There are 10 themes: light and dark in neutral, purple, pink, blue and red.

| Token | Use |
|---|---|
| `--bg` `--surface` `--hover` `--border` | page, raised or selected areas, hover, separators |
| `--text` `--muted` | main and secondary text |
| `--primary` with `--on-primary` | main button and selected item; white in Dark, black in Light, colored in the color themes |
| `--g-xxx` | a gray, named after its value in Dark; Light flips its lightness |
| `--ink-xxx` | colored text and icons |
| `--tint-xxx` | faint colored backgrounds |
| `--green` `--orange` `--amber` `--blue` `--red` | solid fills; the same in every theme |
| `--green-ink` | green text and progress bars |

Rules:

- No raw gray or raw text color in new CSS: it breaks one of the 10 themes. Prefer the first four rows and reach for `--g-xxx` only when they do not fit.
- A new `--g-`, `--ink-` or `--tint-` token needs a value in both the dark and the `light` block.
- On a solid `--green`, `--red` or `--orange` fill write `color: #fff` (or the dark brown already used on orange), because `--text` turns dark in Light.
- Anything drawn on a cover image keeps the dark palette. Reuse a class from the "Dark; anything placed on a cover image" selector list, or add yours to both that list and the last rule of the file.

Meaning of colors: green = success, progress, listening actions; orange = streaks and check-in; blue = charts, information; amber = Premium and points; red (`--ink-f87171`) = errors and deletion.

## Type and size

Quicksand, 14px/20px, weight 500. Weights used: 500 body, 600 controls, 700 headings and numbers.

Chinese uses 975 Maru SC, whose round ends match Quicksand, in 400 and 700. It arrives in small pieces after the page is drawn; until then, and for rare characters it lacks, the font of the device shows. Mark Chinese text with `lang="zh-CN"`. Why this font: [decisions/0005-hanzi-font-and-strokes.md](decisions/0005-hanzi-font-and-strokes.md).

| Element | Size |
|---|---|
| `h1` | 24/32, one per page (`.sr-only` if the design shows none) |
| `h2` | 18 for a section and in dialogs; 16/24 inside a panel; 14/20 elsewhere |
| `small` | 12/16, muted |
| Radius | `--radius-l` 12px panels and cards, `--radius` 8px buttons and fields, `--radius-s` 6px small parts; 99px only filters (`.pills`) and chips |
| Gaps | 4, 8, 12, 16, 20, 24px |

Controls. Whatever stands in one row has one height; `tests/e2e/pages.spec.ts` checks it.

| Control | Size | Where |
|---|---|---|
| `.btn` | 32px, text 13px | in cards, rows and toolbars |
| `.btn.tall` | 36px, text 14px | page header, dialogs, empty states |
| `.btn.big` | 40px, text 14px | the one main action of a screen, sign-in forms, beside a field |
| `.pills`, `.toggle` | 32px | filters, on/off |
| `Segmented` | 36px; `small` 28px | switching a view; small inside panels and the player |
| `.icon-btn` | 32px | |
| Field | 40px; main search 44px | |

- At most one `.white` button per area; the others are `.outline`: a clear border without a fill, so that it looks as high as a white one beside it.
- `.start` makes a button as wide as its row and changes nothing else.
- Borders on hover use `--line-hover`.
- Buttons with a job of their own keep their shape: recording, playing, check-in, grading, games, the start page.

## Layout

- `.content`: 1360px at most, 1524px while the sidebar is collapsed, so that the margins stay the same; padding 39/24/48px. This is what a page gets by default.
- `.mid` as the root element of a page: a 864px reading column.
- `.wide` as the root element: full width with no padding, only for the practice and talk screens.
- Sidebar: 240px, a drawer below 900px. Collapsed it is 76px with icons only; the logo becomes the open button on hover.
- The menu shows all items without scrolling in windows from 600px high, open and collapsed; items stay 36px. Below 680px the group titles become lines, and Premium shares a row with the account. `tests/e2e/sidebar.spec.ts` fails when a new item no longer fits.
- `src/phone.css` holds what only phones and touch screens need and is loaded last; only the admin area comes later. Below 900px `src/components/BottomNav.tsx` shows the main places; it hides on practice, talk and game screens and while typing.
- Touch targets are at least 44px on touch screens. A control that stays smaller belongs in the list in `phone.css` that enlarges only the area it reacts to; `tests/e2e/phone.spec.ts` names what is missing.

Breakpoints: 1180 (two columns become one), 900 (drawer), 700 (compact), 560 (phone). Pages must not scroll sideways at 375px.

## Components: reuse before writing

| Need | Use |
|---|---|
| Top of a page: way back, icon, title, one sentence, actions | `src/components/PageHeader.tsx` |
| Empty state or a failed load: icon, title, one sentence, one action | `src/components/Nothing.tsx` |
| Dialog | `src/components/Modal.tsx` with a `<form>` inside; on phones it slides up from the bottom, with the buttons of `.row.end` below each other |
| Asking before something happens | `src/components/ConfirmDialog.tsx`; signing out: `src/components/SignOutDialog.tsx` |
| Saying that something is done, with undo if it can be taken back | `useToast()` from `src/toast.tsx` |
| Link that leaves through the server, such as to Google | `src/components/AwayLink.tsx` |
| Choice between 2–4 options | `src/components/Segmented.tsx` (`small` inside a panel); filters use `.pills` |
| Choice from a longer list, such as topics | `src/components/PickMenu.tsx`, not a bare `<select>`, whose list ignores the theme |
| On/off | `src/components/Toggle.tsx` |
| Lesson tile, cover | `src/components/LessonCard.tsx`, `src/components/Cover.tsx` |
| Horizontal list | `src/components/Carousel.tsx` |
| Line chart by day | `src/components/DayChart.tsx` |
| Password, with a button to show it | `src/components/PasswordField.tsx` |
| Asking for the password again before a change in the admin area | `usePasswordAgain()` from `src/admin/password-again.tsx`, in a `ConfirmDialog` |
| Code from an email, six boxes | `src/components/CodeInput.tsx` |
| Save a word | `src/components/SaveWord.tsx` |
| Row of a word with sound, pinyin and meaning, inside `.word-list` | `src/components/WordRow.tsx` |
| Choosing a vocabulary set, built on `PickMenu` | `src/components/SetPicker.tsx` |
| Writing one character with checked strokes; trying the characters of a word; a whole word with a suggested rating | `src/components/HanziPad.tsx`; `src/components/WritePad.tsx`; `src/components/WriteWord.tsx` |
| Practice speed | `src/components/SpeedPicker.tsx` |
| The learner's picture | `src/components/MyAvatar.tsx` |
| Not found, not built yet | `src/pages/ComingSoon.tsx` (`missing` for not found) |

Classes: `.btn` with one look (`.white` main action, `.outline` secondary, `.green` check, `.red` delete, `.gray`, `.dashed` add) and one size (none, `.tall`, `.big`); `.icon-btn`; `.tile`; `.tag-hsk`; `.chip`; `.notice`; `.head` (section title with something at its right); `.more` ("see all" link); `.row .between .end .grow .wrap .clip`; `.muted`; `.error`.

Icons come from `lucide-react`: 14px in small buttons, 16px in normal ones, 20px in tiles.

## Page skeletons

`src/pages/WordLists.tsx` is the best model: a full-width list page, a detail page, a dialog, an empty state and a not-found state in one file.

## Adding styles

- Put rules in the file of that area: `src/styles.css` layout, shared, home; `src/library.css` lesson library; `src/practice.css` dictation and shadowing; `src/learn.css` vocabulary, speaking, games; `src/account.css` lists, dictionary, ranking, stats, billing, profile; `src/landing.css` start page; `src/admin/admin.css` admin area, with its own rules for phones.
- Class names are global. Search all CSS files for a name before using it; generic names such as `.level`, `.line` and `.blank` have collided before. Scope with a page class: `.lists .foo`.

## Behavior and wording

- Every control works by keyboard, shows `:focus-visible`, and has a name (`aria-label` on icon buttons). Toggle buttons use `aria-pressed`.
- State is never shown by color alone.
- Hover effects need a touch alternative (`@media (hover: none)`), and motion respects `prefers-reduced-motion`.
- A click in the menu answers at once. Put a part with dozens of cards into `src/components/Later.tsx`, which shows placeholders first, and long pages into `.block` sections, which are laid out only when scrolled to.
- Motion is at the end of `src/styles.css`: `--fast` for pressing, `--normal` for what opens, `--slow` for lists and progress, always with `--ease`. Things appear softly and disappear at once. New effects go inside its `prefers-reduced-motion: no-preference` block; never switch off all animations, because games measure time with theirs. Use `appear()` from `src/motion.ts` only where CSS would start at the wrong moment.
- Animate only `transform`, `translate`, `scale` and `opacity` on anything that holds a page. Animating width or margins lays out the whole page on every frame and stutters.
- What deletes something or is hard to take back asks with `src/components/ConfirmDialog.tsx`: `danger` when something is lost, `typed` when it cannot be brought back. The boxes of the browser are forbidden by ESLint.
- What was done is said with `useToast()`: `text`, the name in `item`, and `undo` if the store has a function that brings it back. A problem is never a toast: it stays next to the field or button that caused it.
- Whatever waits for the server shows it: `aria-busy` on the button that was pressed (a ring appears by itself), `.skeleton` for content. If several buttons can wait, only the pressed one gets `aria-busy`. A failure must end the waiting and say what to do.
- Interface text is short Vietnamese in sentence case, addressing the learner as "bạn". An error says what to do next.
