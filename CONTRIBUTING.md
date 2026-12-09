# Contributing to Awesome Perp DEX

Pull requests are welcome. To keep this directory accurate and useful for traders and developers, every submission must follow these rules:

## Classification Rule (Required)

Every perpetual trading project **must** be submitted to the correct architectural layer:

1. **Layer 1 — Primary Liquidity Venues (`data/venues.json`)**:
   Protocols that run their own matching engine, liquidity pool, risk/liquidation engine, or shared order-book backend (e.g., Hyperliquid, Lighter, dYdX v4, Paradex, GMX, Orderly Network).
2. **Layer 2 — Builder Frontends, Terminals & Aggregators (`data/terminals.json`)**:
   Apps, desktop/mobile trading terminals, bots, wallets, or aggregators that route orders into one or more Layer 1 liquidity venues (e.g., via Hyperliquid Builder Codes or Orderly Network broker rails). Submissions **must** disclose:
   - `underlyingLiquidity`: which Layer 1 venue(s) execute the trades
   - `feeMechanism`: how extra frontend/builder/broker fees are charged
   - `maxExtraFeeBps` or published fee schedule link

## Editorial Guidelines

- **No referral or affiliate links**: URLs must point to clean canonical domains, official docs, or public repositories. PRs containing `?ref=`, `/join/`, or referral codes will be closed.
- **Neutral descriptions**: Describe architecture, execution model, and verifiable specs. Avoid marketing superlatives ("best", "#1", "revolutionary").
- **Primary sources only**: Any fee tier, latency number, or regional restriction added to `data/*.json` must include an `asOf` date and an official documentation URL.
- **Keep CLI scripts zero-dependency**: Scripts under `tools/` must run on Node.js `>=18` using built-in `fetch` and public APIs requiring no API key.
