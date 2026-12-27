# Working with Claude on this project

## Starting a chat

One task per chat. `CLAUDE.md` loads by itself, and the rule for each kind of file loads when that file is opened, so there is no need to explain the project again. A useful request has four parts:

> **Goal** what the learner can do afterwards. **Where** page or route. **Details** screenshot, rules, limits. **Done when** something you can check.

Example: "Add a sort menu to `/word-lists`: newest, name, progress. Remember the choice. Done when it survives a reload and works on a phone."

## Skills

Claude picks these by itself when a request matches; you can also type them.

| Skill | For |
|---|---|
| `/new-feature` | anything touching several files: explore, spec, plan, build, verify |
| `/add-page` | a new screen or route |
| `/add-content` | words, lessons, transcripts, scenarios, games |
| `/verify` | checking a change properly |
| `/add-endpoint` | a backend endpoint |
| `/commit-changes` | committing; runs only when you type it |

Two read-only reviewers can be asked for by name: "use the code-reviewer agent" and "use the ui-reviewer agent".

## Size of a task

- One-sentence change: just ask.
- Several files or an unclear approach: use plan mode (Shift+Tab) or `/new-feature`.
- More than a day of work: write a spec from [specs/_template.md](specs/_template.md) in one chat, then build it in new chats that start with "Implement milestone N of docs/specs/….md".
- Backend: "Do milestone N of docs/backend/roadmap.md", one milestone per chat.

Two chats at the same time should not edit the same files. Use a separate git worktree for each (`claude --worktree <name>`).

## What keeps agents on track

| Check | When |
|---|---|
| Types, lint and unit tests | automatically when Claude finishes, if anything changed since they last passed (`.claude/hooks/check.mjs`) |
| Missing translation, broken learning content, outdated paths in these documents | unit tests |
| Real flows in Chrome, 375px width, untranslated text | tests of the changed part after each change, all of them (`npm run test:e2e`) before a merge into `main` |

## Keeping documents true

A change that makes a document wrong fixes that document in the same commit. If Claude makes the same mistake twice, add one line to the matching file in `.claude/rules/`; if a line no longer prevents a mistake, delete it. Decisions that are costly to reverse get a numbered file in `docs/decisions/`.
