# Wada / Foreground

A static palette explorer for cinematic production design. It contains all 348 numbered plates in Sanzo Wada's 1933 *Dictionary of Color Combinations*, plus deterministic OKLCH-derived foreground relationship palettes for characters, props, and focal objects.

## Build

```sh
uv sync
just build
```

The generated site is in `site/` and can be published directly to GitHub Pages. `just generate` refreshes `docs/assets/palettes.json` from the public archive. `just check` runs Ruff, ty, and pytest. `just precommit` runs the configured prek hooks.

The project is deliberately Markdown-first: the explanatory pages live in `docs/`, and the palette data is plain JSON with hex values. See `docs/method.md` for the color model and source notes.
