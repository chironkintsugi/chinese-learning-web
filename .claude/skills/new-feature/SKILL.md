---
name: new-feature
description: Plan and build a feature that touches several files or has unclear requirements, from exploring to verified result. Use when the user asks for a new function, a larger change to an existing one, or gives a screenshot to implement. Not for one-line fixes, wording or adding learning content.
argument-hint: "[what the learner should be able to do]"
---

# Build a feature

Request: $ARGUMENTS

1. **Understand.** Read `docs/product.md` and `docs/architecture.md`, then the most similar existing page with its CSS and tests. With a screenshot, list every visible element and state before starting.
2. **Settle open points.** Decide small things yourself and mention them. Ask only when the answer changes what gets built.
3. **Plan.** List the files, the state, the reused components, and the cases below. If it takes more than about a day, write a spec from `docs/specs/_template.md` and stop for approval.
4. **Build in working steps.** State and logic first with unit tests, then interface, then translation. A visible control must work; if part cannot be real yet, say so on the screen.
5. **Verify** with the `verify` skill.
6. **Finish.** Correct the documents. Tell the user in Vietnamese what they can do now, what was checked, and what was not.

Cases to cover each time:

- empty, one item, very many items, very long names
- unknown id in the URL, reload in the middle, back button
- free plan limits (`canSave`, `canAddVideo` in `src/store.tsx`)
- no speech recognition, microphone refused, no Mandarin voice
- phone, touch, keyboard only, Light theme, Chinese interface
- data saved before this feature existed
