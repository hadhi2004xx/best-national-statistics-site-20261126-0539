# NusaData — Statistik Indonesia

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/hadhi2004xx/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/hadhi2004xx/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Indonesia in numbers** — a national statistics site that runs entirely from its
own static files: no build step, no network request, no framework.

- **Overview** — headline indicators at a glance: population, GDP, growth, inflation, unemployment, poverty, HDI.
- **Population** — growth 2020–2025, age structure, island groups, largest provinces.
- **Economy** — real GDP growth, sector shares, expenditure, merchandise trade.
- **Prices** — inflation 2020–2025 and monthly 2025, with a working annual/monthly toggle.
- **Employment** — unemployment, labour force, wages, poverty and the poverty line.
- **Provinces** — island groups and the largest provinces, with a sortable, searchable table and a province comparer.
- **Sources** — every figure names its publisher and year where it appears; methods and disagreements between publishers are documented.

Every figure is real and verified: BPS (Statistics Indonesia), World Bank WDI,
IMF World Economic Outlook, UN World Population Prospects, Ministry of Health /
BPS life tables, CIA World Factbook. Data checked 26 November 2026.

## Run it

Serve `app/` with any static HTTP server and open `index.html`:

```sh
python3 -m http.server --directory app 8080
```

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to
`$MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` with
`buildDossier` from `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Design

Precision Technical / Swiss Grid: obsidian ground `#090A0D`, 1px hairline borders,
tabular numerals throughout, one sharp accent `#10B981`. Charts are hand-written SVG.

## License

MIT. See [LICENSE](LICENSE).
