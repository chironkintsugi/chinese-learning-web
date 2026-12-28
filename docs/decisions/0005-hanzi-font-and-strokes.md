# 0005: Font for Chinese and data for strokes

**Status:** accepted

## Decision

- **975 Maru SC for Chinese text**, from `cn-fontsource-975-maru-sc-regular` and `-bold` (license OFL). Before, each device showed its own font, such as YaHei, whose sharp ends do not match Quicksand. If it ever has to go, Noto Sans SC is the substitute.
- **`hanzi-writer` checks the strokes**, with the shapes from `hanzi-writer-data` (Make Me a Hanzi, Arphic Public License).
- **Strokes are packed by 32 neighbors in Unicode.** One file per character meant about 9,500 files and a build of a minute; now there are 682 files, of which a learner loads only those that are needed.

## What was checked

- Both weights hold all 3,106 characters that the words, lessons and conversations used in December 2026. Of 10,990 characters in the dictionary, 166 are missing and fall back to the font of the device.
- Characters that differ between regions, such as 骨, 直 and 角, have their mainland forms.
- All 3,088 characters of the HSK words have strokes.

## Consequences

- Both font packages use the same name and state no weight. The plugin `hanziFont` in `vite.config.ts` adds it; after an update of the packages, check that bold and regular still differ.
- The style sheets of the font are about 180 kB each (51 kB compressed), so `src/main.tsx` loads them after the first drawing. Chinese text may change its look once, shortly after the first visit.
- Pieces of the font must stay separate files (`assetsInlineLimit`), or the style sheet would carry all of them.
- Strokes add about 31 MB to the build and about 10 seconds to building.
- The printed character and the one on the writing pad look different: the font is round, the strokes are those of a brush. The pad shows what to write.
