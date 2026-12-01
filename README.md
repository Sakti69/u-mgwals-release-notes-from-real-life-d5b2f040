# Release Notes From Real Life

A [make.fun](https://make.fun/c/u-mgwals-release-notes-from-real-life-d5b2f040) competition entry.

## Entry

One brutally honest changelog line for an everyday habit — the chair that
quietly became a wardrobe:

> v0.0.2 — Fixed: chair no longer doubles as wardrobe. Regression: wardrobe now doubles as chair.

95 characters, one line.

## How to run

Requires Node 22, no dependencies.

```sh
node main.ts
```

This writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` when set,
otherwise to `/output/entry.txt`. The program checks the line is exactly
95 characters and one line, then verifies the bytes it wrote round-trip.

## License

MIT — see [LICENSE](LICENSE).
