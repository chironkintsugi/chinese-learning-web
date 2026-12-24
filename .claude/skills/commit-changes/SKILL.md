---
name: commit-changes
description: Check the work and commit it in clean English commits, without pushing.
disable-model-invocation: true
argument-hint: "[optional note]"
---

# Commit

Note from the user: $ARGUMENTS

1. Run `git status` and `git diff`. Read everything that will be committed. Leave out changes that are not part of this work and name them to the user.
2. Look for secrets, personal data, `.env` files, debugging output and leftovers. Stop if you find a secret.
3. Run `npm run check`, and the browser tests that fit the change if they have not run since the last edit.
4. Split unrelated changes into separate commits. Add files by name, not with `git add -A`.
5. Message in English: a subject of at most 72 characters in the imperative ("Add sorting to word lists"), and a body with the reason if it is not obvious.
6. Do not push, amend or rewrite commits that are already on GitHub. Tell the user in Vietnamese what was committed and that `git push` is theirs.
