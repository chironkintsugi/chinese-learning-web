# 0002: Theme tokens named after the dark values

**Status:** accepted

## Context

The app was designed dark first with many slightly different grays. Ten themes were added later.

## Decision

Each gray became a token named after its dark value (`--g-333`). Light defines the same names with inverted lightness, and the color themes only change a hue (`--h`) and saturation (`--s`). Colored text (`--ink-…`) and colored backgrounds (`--tint-…`) work the same way.

## Consequences

- One stylesheet serves every theme, with no `[data-theme]` overrides in page styles.
- A name such as `--g-fff` is nearly black in Light. Think of the names as positions on a scale.
- Raw colors are allowed only on solid fills that look the same in every theme, and on cover images.
