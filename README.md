# World in One Day — 29 November 2026

[![Bounty](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/dazhuang30/world-in-one-day-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/dazhuang30/world-in-one-day-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

A one-page newspaper front page that sums up the world's news of
**Sunday, 29 November 2026** — six stories from Europe, Asia, the Middle
East and the United States, plus the day in numbers.

## The day's stories

1. **Spain votes** — snap general election; 38.6 million Spaniards vote for
   all 350 Congress seats, with the conservative PP ahead in the polls.
2. **Taiwan decides** — the KMT wins 11 of 22 local posts; voters pass a
   referendum to revive nuclear power, 62% in favour.
3. **Afghanistan blast** — an explosion at a mining-explosives depot beside a
   school in Kunar kills 10 and wounds 110, most of them children.
4. **Netanyahu's unity offer** — Israel's PM offers to let rival Gadi
   Eisenkot serve first as premier in a unity government.
5. **Davis Cup** — Spain beat Great Britain 2–0 in Bologna to reach the final.
6. **Black Friday record** — US online spending hits a record $13.1 billion,
   up 11% on last year.

Also noted: Macy's 100th Thanksgiving Day Parade steps off a day late after
its first-ever postponement, and the CPTPP opens membership talks with
Indonesia, the Philippines and the UAE.

Every story was checked against a source actually read on the morning of
29 November 2026 (see the build notes in the working directory, not shipped
here). The image was compiled from wire reports as of 10:00 CST; the day
was still young in the West, so a fuller edition may follow.

## Files

- `entry.png` — the image: 1024×1024, 224,131 bytes.
- `design.html` — the HTML source the image was rendered from, so its
  provenance is transparent.
- `main.ts` — copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` and
  prints a self-check of its size and dimensions.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see `LICENSE`.
