# Solana Liquidity Atlas

English-first long-tail market analytics for the Solana ecosystem, with an Indonesian UI toggle. Built for the CoinGecko Long Tail **Analytics, Data & Media** track.

Unlike a single-token checker, the Atlas maps a whole market universe: the top 250 CoinGecko Solana-ecosystem markets by market cap, grouped into large / mid / small / micro cohorts.

## What it does

- Cohort heatmap: tile size follows market cap, color follows 24h change, labels show volume/market-cap activity.
- Insight cards: visible token count by cohort, total market cap, 24h volume, median volume/mcap, median volatility, median ATH drawdown, and missing-data counts.
- Filters and ranking: search, cohort, stablecoin exclusion, minimum volume/mcap, ATH-drawdown floor, sort by market cap, activity, volatility, volume, or closeness to ATH.
- Export the current filtered report as CSV or JSON with summary, source, and generation time.
- Read-only: no wallet connection, trading, swaps, or transaction execution.

## CoinGecko integration

Core endpoint:

```text
GET /coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=250&page=1&price_change_percentage=24h,7d,30d
```

Local mode uses `server.mjs`, an allowlisted read-only proxy. It injects `COINGECKO_API_KEY` from the environment as `x-cg-demo-api-key` (demo) or `x-cg-pro-api-key` (Analyst/pro) so the key never reaches the browser or repo. Static hosting calls CoinGecko's public API keylessly and is subject to stricter rate limits.

## Method and limits

- Cohorts: large ≥ $1B, mid $100M–$1B, small $10M–$100M, micro < $10M market cap.
- Volume/market-cap is a trading-activity proxy. It is **not** pool reserve liquidity and must not be read as exit depth.
- Volatility is the root-mean-square of available 24h and 7d percentage moves.
- ATH drawdown compares current price with CoinGecko ATH.
- Missing values are shown as missing, excluded from medians, and counted in insight cards. No sample or invented market data is displayed when CoinGecko fails.
- Universe is limited to CoinGecko's Solana-ecosystem category and the top 250 by market cap; smaller long-tail tokens outside that page are not covered.
- Analytics only: not financial advice, a contract audit, or a holder-distribution check.

## Run

```bash
npm start          # http://localhost:4174
npm test           # unit + local smoke
npm run smoke:live # real CoinGecko category request
```

With an Analyst key in hosting secrets:

```bash
COINGECKO_API_KEY=... COINGECKO_PLAN=analyst npm start
```

## Assets

- `assets/logo.svg`
- `assets/demo-screenshot.png` — live-data screenshot
- `assets/demo-video-en.mp4` — English narration, Indonesian burned-in subtitles

MIT licensed.
