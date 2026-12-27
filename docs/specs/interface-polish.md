# Interface polish

**Status:** approved; milestones 1–3 done, 4 and 5 open

## Problem and goal

The app works but tells people too little. Signing out happens at once, dangerous actions used the plain boxes of the browser, waiting shows as a faded button, almost nothing moves, and the home page does not say what to learn next. Afterwards every action answers visibly: it asks when something is at stake, shows that it is working, and says how it ended.

No new dependency, no change to the server or to saved data. The quiet look and all 10 themes stay.

## Behavior

**Confirming.** `src/components/ConfirmDialog.tsx` names the thing, says what will happen, and has a button that says what it does. While the action runs the dialog waits and cannot be closed; if it fails, the dialog stays with the reason and allows another try.

| Action | Dialog |
|---|---|
| Sign out | Asks. If changes could not be sent, a second, red dialog warns that they will be lost |
| Sign out everywhere, unlink Google, turn off Premium | Asks and says what follows |
| Delete a word list, a video, an own scenario | Red button, with the name |
| Restore a backup | Red button; the current data can be saved first |
| Erase all data | Red button, the word "XÓA" ("删除" in Chinese) has to be typed; the data can be saved first |

In a red dialog the focus starts on "Huỷ", so that Enter does no harm. Capital letters and accents of the typed word do not matter.

**Waiting.** A button that waits has `aria-busy` and shows a ring after 150 ms. Content on its way shows `.skeleton`. Nothing waits forever: a failure replaces the skeleton with what went wrong. On a device that has never synced and has no progress, the home page shows skeletons instead of zeros.

**Results (milestone 2).** `src/toast.tsx` shows a short message at the edge of the screen for 5 seconds (8 with undo), at most three, longer under the mouse or the focus. It also lies above an open dialog, but cannot be pressed until that is closed. "Hoàn tác" is offered after removing a word on the page of its list, a list or a scenario. Undoing writes a newer `updatedAt`, for a list also on its words, so that it wins over a deletion that was already synced. Videos have no undo, because their scores go with them.

**Motion (milestone 3).** Pages, dialogs, menus and lists appear softly in 120–300 ms; closing is instant. Small celebrations for the check-in, a right sentence and a finished session, no confetti. Everything new sits inside `prefers-reduced-motion: no-preference`. Animations are not switched off as a whole, because games measure time with them.

**Phone (milestone 4).** A navigation bar at the bottom, dialogs that slide up from the bottom, touch targets of at least 44px.

**Home (milestone 5).** One "Học tiếp" card at the top: words due for review, else a lesson that was begun, else the first set with new words, else a new lesson. Which lesson was practiced last is not saved, so "begun" means partly done.

## Out of scope

Colors and brand, the start page, the layout of practice screens and games, making `/feedback` and `/community` real.

## Data

None.

## Milestones

Each is one commit, leaves the app working, and is shown to the owner before the next begins.

1. **Confirming and waiting.** **Done when:** no box of the browser is left (ESLint forbids them), and every request shows that it is running and how it failed.
2. **Results and undo.** **Done when:** a list that was deleted, synced and brought back is also back on a second device, with its words.
3. **Motion.** **Done when:** the app is complete with reduced motion, and changing pages does not stutter.
4. **Phone.** **Done when:** the main flows work with one hand at 375px, and no page scrolls sideways.
5. **Home.** **Done when:** each case of "Học tiếp" is tested, and the owner has approved pictures of the page.
