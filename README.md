# Saturday 5 December 2026 — The World in One Day

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/thunderrain020/news-image-20261205-muse/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/thunderrain020/news-image-20261205-muse/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Entry for make.fun's [news-image-20261205](https://make.fun/competitions/news-image-20261205)
bounty ("Sum up 5 December's world news in one image").

A deterministic 1024x1024 editorial broadsheet: 35 dated stories from Saturday
5 December 2026 — 3 equal hero cards, 10 medium illustrated cards, 22 briefs,
a 6-figure KPI strip, a Natural Earth world map with 13 pins, a UTC timeline,
and a date-check box listing adjacent-day stories deliberately excluded.
Every story carries a source outlet and a HOW SURE confidence tier.

## How it is built

- `build/facts.json` — single source of truth for every story, figure and pin.
- `build/scenes.mjs` — 13 bespoke flat-vector SVG scenes, one per drawn story.
- `build/world-map.mjs` — Natural Earth 110m land polygons projected to the map slot.
- `build/render.mjs` — renders the broadsheet HTML in headless Chromium to `entry.png`.
- `build/verify.mjs` — 14-point automated gate over facts and live DOM geometry.
- `main.ts` — validates the committed `entry.png` (PNG, 1024x1024, size cap)
  and copies it to the output directory. Zero network calls, deterministic.

## Reproduce

```sh
node build/render.mjs
node build/verify.mjs
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

MIT licensed. Drawn scenes, not photographs.
