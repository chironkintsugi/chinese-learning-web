# Accounts and sync

**Status:** built (milestones 1–6 of [../backend/roadmap.md](../backend/roadmap.md))

## Problem and goal

Progress lives in one browser: clearing it or changing device loses everything. A learner can create an account, sign in on another device and find the same progress there. Using the app needs an account (decided by the owner after milestone 2).

## Behavior

**Signed out.** `/` shows a start page; every other page leads to signing in and opens afterwards. Progress already saved in the browser stays there and is found again after signing in.

**Register / sign in.** Email and password. Register needs a password of at least 10 characters, and then the 6-digit code sent to the email. The account is created only with the code, so nobody can take an address that is not theirs. A code is valid for 15 minutes and five guesses; for 24 hours a new one can be sent without typing the password again; one address gets at most ten mails a day. It is a code and not a link, because the owner of an address might click a link that a stranger caused. Wrong email and wrong password give the same message.

**Sign in with Google.** A button on the sign-in and register pages.

- An account is recognized by Google's permanent id (`sub`), never by the email, which can change.
- First time, and the email is new here: an account without a password is created, with the name from Google. Google's picture is not copied.
- The email already belongs to an account here: **that account is opened and linked**, so one email is always one account (decided by the owner after milestone 2b was built). Its password keeps working. Only if it is already linked to a different Google account is the sign-in refused.
- This is safe only because every password account has confirmed its email. Accounts made before that step existed, all of them from development, have not: delete them before the app opens to the public.
- Google reports the email as unverified: refused.
- Profile page: link or unlink Google, add a password. The last way to sign in cannot be removed. After unlinking, signing in with Google links again if the email is the same; the confirmation says so.

**First sign-in on a device.** Local progress is merged into the account with the rules below, then the merged result replaces the local copy. Nothing is asked, because merging never discards progress.

**While signed in.** Changes appear at once and are saved locally first. They are sent 2 seconds after the last change, when the tab is hidden, when the connection returns, and at startup. Offline use works; pending changes stay on the device. After a failure the app tries again by itself, first after about 5 seconds and then with pauses that double up to 5 minutes; a returning connection, hiding the tab with unsent changes, or the button on the profile page tries at once. A request without an answer counts as failed after 60 seconds.

**Sign out.** Sends pending changes, ends the session, then clears account data from the browser, since the device may be shared. If changes cannot be sent, ask before discarding them. Other open tabs of the browser leave too. Theme and language stay. "Sign out everywhere" ends the sessions of other browsers but cannot empty them; they ask to sign in again.

**Somebody else signs in** after a session has ended by itself: the data of the first person is dropped from the browser; with unsent changes it is set aside under `clw:unsent:<user id>` and continued when they return.

**Erase all data / restore a backup.** Signed in, both apply to the account and every device (see *Epoch*). The confirmation says so. A backup replaces everything that was learned. Name, picture and Premium are not part of either. Both need the server; without it nothing changes. A restore erases first and then sends the backup like a first import, so if the connection breaks in between, the rest follows from this browser.

**Delete account.** Needs the password, or signing in with Google again if there is none. Removes everything the server has about the person. The progress in the browser stays, and the dialog says so. The next account that signs in there takes it over.

**Session expired.** While the server cannot be reached, the app keeps working for the remembered account. Once the server says that the session has ended, the app asks to sign in again, also at `/`, says why, and keeps pending changes for that account. Afterwards it returns to the same page.

## What syncs and how it merges

Merging the same data twice, or in another order, must give the same result.

| `State` field | Rule |
|---|---|
| `checkins` | union of days |
| `minutes` | each device sends its own total per day and skill; the server keeps the highest total per device and sums over devices |
| `dictation`, `shadowing` | per sentence, the better result by `better()` |
| `cards` | the newest review wins; needs a new `reviewedAt` |
| `best` | highest score per game |
| `lists` (name) and their `words` | per list and per word in a list, the newest change wins; deletion is a change |
| `favorites` | per lesson, the newest change wins; deletion is a change |
| `reads` | per article, the newest change wins; taking the mark away is a change |
| `videos`, `scenarios` | per id, the newest change wins; deletion is a change. Deleting a video deletes its scores |
| `talks` | union by id; never edited; the app shows the newest 50 |
| `skipClozeIntro` | true once true anywhere |
| `profile` first, last, avatar | newest change wins. The email comes from the account and is not synced |
| `premiumUntil` | **server to client only**; a value sent by a client is ignored. While the account has none, the local trial of a browser stays there |
| theme, language, `clw:account` | stay on the device |

`better()` ranks a passing number above `null` (self-assessed), and `null` above a failing number; between two numbers the higher wins. That is a total order, so the merge is safe. It is in `shared/src/score.ts`, for both sides.

**Minutes need care.** After a pull `minutes` holds the sum over all devices. Sending that sum back would count it twice. The device therefore keeps its own totals separately and sends only those; the server answers with the sum of all *other* devices, and the device adds its own.

**Clocks.** "Newest" uses the client time of the change. The server lowers times in the future to its own time. An equal time is settled by comparing the values, so that the result does not depend on order. For cards without a time, the later due date wins.

**Deletions** are kept as rows with `deletedAt`. Otherwise an old device would bring deleted items back. Words of a deleted list are not deleted one by one, so that they are still there if a later renaming keeps the list. The scores of a deleted video are really removed; scores another device sends for it afterwards are ignored. Known gap: if the video is added again, a device that was offline all the time keeps its old scores for itself.

## Protocol

One request does both directions: `POST /api/sync`.

```jsonc
// request
{ "userId": "uuid", "deviceId": "uuid", "epoch": 1, "since": 41, "changes": { "checkins": [{ "day": "2026-01-05" }], "minutes": [ … ], "cards": [ … ] } }
// response
{ "epoch": 1, "rev": 57, "premiumUntil": null, "changes": { … everything of this user changed after rev 41 … } }
```

- `rev` is a counter per user. A sync locks the user row, raises the counter once and stamps the changed rows with it. The lock guarantees that no smaller number appears later, so `since` never skips a change.
- Sending the same changes again has no effect, so a request can simply be retried after a network error.
- A change that loses is not stored, but the stored row gets the new `rev`, so the answer tells the sender what won.
- `userId` is only compared with the session: an old tab must not send the data of one person into the account of another (`409 other_account`). `epoch` is missing until the server has answered once.
- A tab that was opened before an update leaves out what it does not know in an answer: a new key in `changes`, or a new `skill` in `minutes`. Requests are checked strictly. After its update a device asks once more from `since: 0`, see `catchUp()` in `src/sync.ts`; the server is therefore updated before the web app.
- A request holds at most 1,000 changes and 900 KB; the client sends larger sets in several requests.
- **Epoch.** Erasing or restoring raises `epoch`. A device with an older epoch gets `409 stale_epoch`, drops its local copy and pending changes, takes a new `deviceId`, and pulls again from 0. Only an unsent change of name or picture is kept. `DELETE /api/me/data` answers the new `epoch`, so that a restore interrupted by a later erase on another device loses against it.

## Client design

- `useStore()` keeps its current functions, so pages do not change.
- `src/sync.ts` compares the state before and after every change and remembers which things are pending, with the time. It needs no copy of the last synced state, builds the request and applies the answer; the store sends it. Pending things keep their local value until the server has decided.
- `localStorage['clw:sync']` holds `{ userId, deviceId, epoch, since, own, pending }`, where `own` are the minutes of this device. Data of one user is never merged into another account: if `userId` differs, local account data is dropped first.
- New timestamps (`reviewedAt`, `updatedAt`) are missing in old data. Treat a missing time as 0, which means any dated change wins. Where the order of a list matters, old entries get the numbers 1, 2, 3… instead.
- **Full `localStorage`.** State and `clw:sync` are saved both or not at all; otherwise a change could be saved without being marked as pending. If they do not fit, the app goes on in memory and syncs as usual. Once everything is sent, the older saved state is marked as a new device that starts from 0, so that a reload gets everything back and minutes stay right.
- What does not pass the schemas, such as damaged old data, stays on the device and does not hold up the rest.
- Incoming data is checked with the Zod schemas before it reaches the store.

## Interface

- `/login`, `/register`: `src/pages/SignIn.tsx`; the code is asked for on `/register`.
- Profile page: sync state (up to date, waiting, error with a retry button; no room in the browser; for 7 days, that an erase or restore elsewhere replaced the data here), change password, sign out everywhere, delete account.

## Out of scope here

Password reset, Facebook sign-in, payments, a real leaderboard. All are later milestones in the roadmap. Password reset is required before the public can register.

## Acceptance

1. Two browsers with different local progress sign in to the same account; both end with the merged result, whatever the order.
2. Practicing 5 minutes on each of two devices shows 10 minutes on both, also after repeated syncs.
3. A word deleted on A while B is offline and unchanged is gone on B after B reconnects.
4. Losing the connection during a sync loses nothing and counts nothing twice.
5. After signing out and in as another user, nothing of the first user is visible or uploaded.
6. With the server stopped, the start page works with no console errors, and a signed-in learner can go on practicing.
