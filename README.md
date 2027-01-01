# SCHINESE

A web app for Vietnamese speakers learning Chinese: dictation, shadowing, scripted speaking practice, HSK 3.0 vocabulary (levels 1 to 9) with spaced repetition, word games, a Chinese–Vietnamese dictionary, and progress statistics. The interface is available in Vietnamese and Chinese, with ten color themes.

Your progress is stored in your browser and synced with your account; the profile page can save and restore a backup file. Using the app needs an account, so the server in `server/` has to run.

## Run it

Needs Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

Speech recognition works in Chrome, Edge and Safari. Sentences are read out by the Mandarin voice of your device.

### The server

Without it only the start page works, because the app itself needs an account.

Needs PostgreSQL running on this computer (developed with version 18).

```bash
npm run db:setup     # once: asks for the password of the "postgres" user, creates the databases and server/.env
npm run db:migrate   # creates or updates the tables
npm run dev:server   # in a second terminal, next to "npm run dev"
```

Then http://localhost:5173/api/health answers `{"ok":true}`. If PostgreSQL listens elsewhere, set `PGHOST`, `PGPORT` and `PGUSER` before the setup.

### The admin area

The first admin is made on the command line, with the email of an account that exists already:

```bash
npm run make-admin -- you@example.com
```

After reloading the app, that account has "Trang quản trị" in its menu and can add others there.

### AI for editors (optional)

Claude suggests a topic for reading passages when counting words is not enough, and drafts missing translations. Create a key in the [Claude Console](https://platform.claude.com/settings/keys), add it to `server/.env` as `ANTHROPIC_API_KEY` and restart the server. Requests cost money; the page "Bộ phân loại" shows how much and holds the limit for a month, 2 USD to start with. `npm run measure-ai` tells how often the topic is right and costs a few cents. Without a key nothing about AI is shown.

### Mail

Registering sends a 6-digit code. Without a mail server the code appears in the window of `npm run dev:server`, which is enough for development. To send real mail, add `SMTP_HOST`, `SMTP_USER` and `SMTP_PASSWORD` to `server/.env` and restart the server. For Gmail: `smtp.gmail.com`, your address, and an [app password](https://myaccount.google.com/apppasswords), which needs 2-step verification.

### Sign in with Google (optional)

1. In the [Google Cloud console](https://console.cloud.google.com/apis/credentials) create an OAuth client of type "Web application". While the consent screen is in testing, add your own address as a test user.
2. Authorized redirect URI: `http://localhost:5173/api/auth/google/callback`.
3. Add `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` and `PUBLIC_URL=http://localhost:5173` to `server/.env` and restart the server.

Open the app as `http://localhost:5173`, not `127.0.0.1`. Without these settings the button is not shown.

## Check it

```bash
npm run check      # types, lint, unit tests, build
npm run test:e2e   # browser tests, needs Google Chrome
npm run test:api   # server tests, need the test database from db:setup
```

GitHub Actions runs `npm run check` on every push to `main` and on every pull request (`.github/workflows/check.yml`). The other two run only on your computer.

## Documentation

- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Features, and what is sample data](docs/product.md)
- [Working on this project with Claude Code](docs/workflow.md)
- [Backend roadmap](docs/backend/roadmap.md)

## Credits

Dictionary data: [CVDICT](https://github.com/ph0ngp/CVDICT) by Phong Phan, based on CC-CEDICT, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), converted to columns in `public/cvdict.txt`. The converted file is under the same license.

HSK 3.0 word list: [aixwork/hsk-3.0-word-list](https://github.com/aixwork/hsk-3.0-word-list), from the syllabus of November 2025, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); `tests/data/hsk30.csv` keeps its level, word, pinyin and part of speech. All 11,000 entries were compared with the [official syllabus](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf) (PDF, linked from [chinesetest.cn](https://www.chinesetest.cn/news/51336883)) and match. Meanings and examples were written for this app.
