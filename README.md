# World in One Day — 29 November 2026

[![Bounty](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/dazhuang30/world-in-one-day-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/dazhuang30/world-in-one-day-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

A one-page newspaper front page that sums up the world's news of
**Sunday, 29 November 2026** — six stories from Europe, Asia, the Middle
East and the United States, plus the day in numbers. This is the **v2
full-day edition**: it updates the morning edition with the results that
came in during the day — Spain's election outcome, the Davis Cup final,
and the end of the Israeli unity talks.

## The day's stories

1. **Spain votes — the right wins a majority** — the conservative PP takes
   134 seats and Vox 52, a combined 186 of 350 (176 needed); Sánchez
   concedes, ending eight years in office.
2. **Taiwan decides** — the KMT wins 11 of 22 local posts; voters pass a
   referendum to revive nuclear power, 62% in favour.
3. **Afghanistan blast** — an explosion at a mining-explosives depot beside a
   school in Kunar kills 10 and wounds 110, most of them children.
4. **Unity talks end** — Gadi Eisenkot **rejects** Netanyahu's offer of a
   rotation unity government; the negotiations close on Sunday.
5. **Davis Cup — Italy take a fourth straight title** — Italy beat Spain
   2–1 in Bologna; Musetti and Vavassori win the deciding doubles 6–2, 7–5
   over Alcaraz and Granollers.
6. **Black Friday record** — US online spending hits a record $13.1 billion,
   up 11% on last year.

Also noted: El Niño floods kill 34 in Ecuador and flood cities in Peru;
after Houthi strikes on Jeddah and gas facilities, Pakistan sends troops
to Saudi Arabia.

Every story was checked against a source actually read on 29 November 2026
(Reuters, WSJ, Times, Xinhua, ATP). The image was compiled from wire
reports as of 23:00 CST, 29 November 2026.

## Files

- `entry.png` — the finished image: 1024×1024, 221,021 bytes (v2).
- `design.html` — the HTML source the image was rendered from, kept in
  the repo so the image's provenance is transparent; it is rendered with
  headless Chromium at 1024×1024.
- `main.ts` — copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` and
  checks the PNG header, size and dimensions before finishing.

## Run

To reproduce the image and the entrypoint check locally:

```sh
node render.js   # re-renders entry.png from design.html
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see `LICENSE`.
