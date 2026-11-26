# NusantaraStats

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/fikrichn/nusantara-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/fikrichn/nusantara-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusantaraStats — Statistik Indonesia: a national statistics site that runs offline in a web browser, on a desktop and on a phone. Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC.

Indonesia in numbers, without jargon: population (284.67 million, SUPAS 2025), economy (GDP Rp23,821 trillion, +5.11% in 2025), welfare (HDI 76.59 in 2026, poverty 8.25%), and the ten largest provinces — every figure with its source and year, from Badan Pusat Statistik (BPS).

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — Beranda, Penduduk, Ekonomi, Kesejahteraan, Provinsi, and Sumber Data are all hash routes of the one static site under `app/`. No build step, no network requests, no trackers, no cookies.

## Layout

- `app/` — the site: `index.html`, `style.css`, `data.js` (every figure, with sources), `charts.js` (hand-rolled SVG charts), `views.js` (one render function per page), `main.js` (hash router + province table search/sort)
- `main.ts` — the entry program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's `buildDossier`
- `screenshots/` — 4 real renders of the site (desktop cover, economy, provinces, phone)
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged

## Sources

Badan Pusat Statistik (BPS): SUPAS 2025, Pendapatan Nasional Indonesia 2021–2025, IPM 2026, Berita Resmi Statistik. Full source list on the site's Sumber Data page.

---

<sub>Entered on [make.fun](https://make.fun/?ref=zzaypqsc&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
