# Contributing to Awesome Perp DEX

Pull requests are welcome. Please place new entries in the right file so traders can clearly tell protocols with their own liquidity apart from frontends that route orders elsewhere:

## Where to Add a Project

1. **Perp DEX Protocols (`data/venues.json`)**:
   Protocols that run their own matching engine, RFQ desk, liquidity pool, or shared order book (e.g., Hyperliquid, Lighter, Variational, GMX v2, Orderly Network). Include exact base `makerFee`, `takerFee`, and an official fee docs URL.
2. **Trading Terminals, Apps & Wallets (`data/terminals.json`)**:
   Desktop/mobile terminals, copy-trading apps, aggregators, AI trading agents, Telegram bots, or wallets that route orders to one or more perp DEXs. Include:
   - `tags`: one or more tags from `tagTaxonomy`
   - `underlyingLiquidity`: which perp DEX(s) fill the orders
   - `builderFee`: published extra builder/frontend fee (if applicable)

## Editorial Rules

- **No referral or affiliate links**: Use clean official URLs only. PRs with `?ref=`, `/join/`, or referral codes will be closed.
- **Plain, factual notes**: State fees, supported markets, and actual features without marketing hype ("best", "#1", "revolutionary").
- **Verifiable numbers**: Any fee tier or volume figure added to `data/*.json` must note its `asOf` date and public source.
- **Zero-dependency CLI scripts**: Scripts in `tools/` should run on Node.js `>=18` using built-in `fetch` and public APIs with no API key required.
