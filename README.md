# SCHINESE

A web app for Vietnamese speakers learning Chinese: dictation, shadowing, scripted speaking practice, HSK 1–2 vocabulary with spaced repetition, word games, a Chinese–Vietnamese dictionary, and progress statistics. The interface is available in Vietnamese and Chinese, with ten color themes.

There is no server yet. Your progress is stored in your browser; the profile page can save and restore a backup file.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

Speech recognition works in Chrome, Edge and Safari. Sentences are read out by the Mandarin voice of your device.

## Check it

```bash
npm run check      # types, lint, unit tests, build
npm run test:e2e   # browser tests, needs Google Chrome
```

## Documentation

- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Features, and what is sample data](docs/product.md)
- [Working on this project with Claude Code](docs/workflow.md)
- [Backend roadmap](docs/backend/roadmap.md)

## Credits

Dictionary data: [CVDICT](https://github.com/ph0ngp/CVDICT) by Phong Phan, based on CC-CEDICT, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), converted to columns in `public/cvdict.txt`. The converted file is under the same license.
