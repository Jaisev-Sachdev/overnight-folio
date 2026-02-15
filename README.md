# Folio — Portfolio Dashboard

A real-time portfolio dashboard that aggregates crypto, equities, and Polymarket prediction market positions into a single, clean interface.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8)

## Features

- **📊 Overview** — Total portfolio value, P&L, and allocation breakdown at a glance
- **🪙 Crypto** — Live prices from CoinGecko with 24h change, holdings value, and cost basis P&L
- **📈 Equities** — Full equity positions table with sector tags, allocation bars, and P&L
- **🎯 Polymarket** — Prediction market positions with status badges, entry/current prices, and expiry dates
- **📉 Performance Chart** — Interactive area chart with 7D/30D/90D time periods
- **🎨 Allocation** — Donut chart showing asset class and equity sector breakdown
- **🔄 Auto-refresh** — Data refreshes every 60 seconds
- **🌙 Dark theme** — Custom dark UI with glow effects and smooth animations

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Charts:** Recharts
- **Data:** CoinGecko API (crypto prices), static data (equities/Polymarket — swap for your APIs)

## Getting Started

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Customization

Edit `src/lib/api.ts` to:
- Update `CRYPTO_HOLDINGS` with your crypto positions
- Update `EQUITY_POSITIONS` with your stock portfolio
- Connect real APIs for equities (e.g., Yahoo Finance, Alpha Vantage)
- Connect Polymarket Data API for live prediction market data

## Deploy

```bash
vercel --prod
```

## License

MIT
