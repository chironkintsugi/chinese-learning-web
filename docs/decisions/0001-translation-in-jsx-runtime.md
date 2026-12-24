# 0001: Translate in the JSX runtime

**Status:** accepted

## Context

The interface was written directly in Vietnamese. Adding Chinese with a `t('key')` library would have meant touching every string in about 50 files and reading keys instead of words.

## Decision

Vietnamese text in JSX is the source and the lookup key. A custom JSX runtime (`src/i18n/jsx-runtime.ts`) passes the text children and the `title`, `aria-label`, `placeholder` and `alt` attributes of each element through `tr()`, which looks them up in `src/i18n/zh.ts`. Switching language reloads the page.

## Consequences

- Components stay readable, and new strings need only one line in `src/i18n/zh.ts`.
- Study content must opt out with `translate="no"`, or a word's meaning could be translated by accident.
- Text split by `{…}` becomes separate keys. A full template string plus a pattern gives better translations.
- `jsxImportSource: '@i18n'` in `vite.config.ts` and its `liveI18n` plugin belong together. Without the plugin Vite pre-bundles an old copy of the dictionary and translations stop updating in development.
- Changing a Vietnamese string breaks its translation. `tests/unit/i18n.test.ts` catches that.
- A third language needs one more dictionary, and `Lang` and `tr()` extended.
