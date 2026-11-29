# World News — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Francis-G-Liu/news-image-20261129-v2/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Francis-G-Liu/news-image-20261129-v2/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

One image that sums up the world's news of **Sunday 29 November 2026**,
built as a newspaper front page: Spain's snap election as the lead story,
plus Pakistan's troop deployment to Saudi Arabia, Russia's claim of 1,246
Ukrainian drones downed overnight, the school blast in Afghanistan, the
Myanmar airstrikes, and Uganda's first mRNA Ebola vaccine trial — with a
footer strip covering Taiwan's nuclear vote, Duterte's ICC trial opening,
Mike Love's death, the Ecuador floods, and the UN Palestinian solidarity day.

## How it was made

The front page was hand-written as a single HTML document (original layout,
colours and icon tiles drawn in CSS/SVG — no photographs, no copied artwork),
rendered once to `entry.png` (1024×1024) with headless Chromium, and shipped
in this repository. `main.ts` simply copies that image to `/output/entry.png`,
so both grader runs produce byte-identical output with no network access.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources (all reported on 29 Nov 2026)

- Spain snap election — Al Jazeera live blog; The Guardian
- Pakistan troops to Saudi Arabia — NDTV; The Seattle Times
- Russia / Ukraine drone war — ABC News; Ukrinform
- Afghanistan school blast — AP; Al Jazeera
- Myanmar airstrikes — AP; The Seattle Times
- Uganda mRNA Ebola trial — Algenom daily briefing

## License

MIT — see [LICENSE](LICENSE).

<!-- ref: weyfgvzj -->
