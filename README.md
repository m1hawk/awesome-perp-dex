# Awesome Perp DEX [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

A curated open-source directory and **zero-API-key market data CLI toolkit** for decentralized perpetual futures exchanges (Perp DEXs).

Unlike flat directories that mix independent matching engines with frontend wrappers, this repository strictly separates **Layer 1 Primary Liquidity Venues** from **Layer 2 Builder Frontends, Pro Terminals, and Wallet Wrappers**—making underlying liquidity, bridge risk, and extra builder/broker fees transparent.

- **Web directory**: [m1hawk.github.io/awesome-perp-dex](https://m1hawk.github.io/awesome-perp-dex/)
- **Structured datasets**: [`data/venues.json`](./data/venues.json) · [`data/terminals.json`](./data/terminals.json)
- **Editorial policy**: Neutral, primary-source verified, **no referral codes or affiliate links** (see [`CONTRIBUTING.md`](./CONTRIBUTING.md)).

---

## Contents

- [Why Two Layers? Liquidity Engines vs. Wrapper Terminals](#why-two-layers-liquidity-engines-vs-wrapper-terminals)
- [Layer 1 — Primary Liquidity Venues](#layer-1--primary-liquidity-venues)
- [Layer 2 — Builder Frontends, Pro Terminals & Aggregators](#layer-2--builder-frontends-pro-terminals--aggregators)
- [24/7 On-Chain Stocks, Commodities & Pre-IPO Perps (RWA)](#247-on-chain-stocks-commodities--pre-ipo-perps-rwa)
- [Open-Source CLI Market Data Toolkit (`tools/`)](#open-source-cli-market-data-toolkit-tools)
- [Third-Party Analytics, Explorers & Research Dashboards](#third-party-analytics-explorers--research-dashboards)
- [Official SDKs & Public Market Data APIs](#official-sdks--public-market-data-apis)
- [Primary Docs, Fee Verification & Execution References](#primary-docs-fee-verification--execution-references)
- [Contributing](#contributing)

---

## Why Two Layers? Liquidity Engines vs. Wrapper Terminals

Modern on-chain perpetual trading splits into two distinct layers:

1. **Layer 1 — Primary Liquidity Venues & Headless Backends**: Protocols that run their own matching engine, liquidity pool, risk/liquidation engine, or shared order book (e.g., Hyperliquid, Lighter, dYdX v4, Paradex, GMX v2, Orderly Network).
2. **Layer 2 — Builder Frontends, Trading Terminals & Wallet Perps**: Consumer apps, mobile terminals, pro workstations, bots, and embedded wallet interfaces (e.g., `fomo`, `Based`, `Insilico`, `Dexari`, `WOOFi Pro`, `Phantom/Rabby Perps`) that route order flow into Layer 1 liquidity.

**Two practical implications for traders:**
- **Extra frontend markups**: On Hyperliquid, the official web app charges `0 bps` frontend fee, whereas third-party terminals using [Hyperliquid Builder Codes](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes) require an on-chain `ApproveBuilderFee` signature and may add up to `10 bps` (`0.10%`) on perps (or `100 bps` on spot) on top of protocol tiers. Orderly-powered brokers similarly configure broker fee schedules over the shared Orderly CLOB.
- **Shared liquidity and bridge risk**: Spreading collateral across multiple frontends backed by the same underlying venue does not diversify matching-engine, validator, or bridge risk.

---

## Layer 1 — Primary Liquidity Venues

Machine-readable dataset: [`data/venues.json`](./data/venues.json)

### App-Chain & ZK-Rollup CLOBs

| Venue | Architecture | Settlement | Base Fee Model | Funding | Docs |
|---|---|---|---|---|---|
| **[Hyperliquid](https://app.hyperliquid.xyz)** | Sovereign L1 (HyperBFT + HyperCore CLOB + HyperEVM) | Hyperliquid L1 (Arbitrum USDC bridge) | Tier 0: `0.0150%` maker / `0.0450%` taker (`$0` order gas) | 1h | [Docs](https://hyperliquid.gitbook.io/hyperliquid-docs) |
| **[Lighter](https://app.lighter.xyz)** | Custom Ethereum ZK-Rollup + L1 escape hatch | Ethereum L1 / ZK-Rollup (USDC) | Standard: `0%` / `0%` (`300ms` taker delay, `1 bp` TWAP/RFQ); Premium: `0.0040%` / `0.0280%` | 1h | [Docs](https://docs.lighter.xyz) |
| **[dYdX v4](https://dydx.trade)** | Cosmos SDK app-chain with validator order books | dYdX Chain (Noble / CCTP USDC) | Tiered maker/taker with maker rebates | 1h | [Docs](https://docs.dydx.exchange) |
| **[Paradex](https://app.paradex.trade)** | Starknet Appchain (unified margin: perps + perp options) | Ethereum / Starknet (USDC) | Retail & Pro tiered schedules | Continuous | [Docs](https://docs.paradex.trade) |
| **[edgeX](https://pro.edgex.exchange)** | StarkEx / EDGE Chain order book | Ethereum L2 ZK settlement | Tiered maker/taker (VIP tiers) | 4h / 8h | [Docs](https://edgex-1.gitbook.io/edgex-documentation) |
| **[Aster](https://www.asterdex.com)** | Multi-chain CLOB + hidden-order (Shield) modes | BNB / Ethereum / Arbitrum / Solana | Tiered CLOB + simple pool mode | 8h | [Docs](https://docs.asterdex.com) |

### Oracle, Pool, RFQ & RWA-Native Engines

| Venue | Model | Settlement | Notes | Docs |
|---|---|---|---|---|
| **[GMX v2](https://app.gmx.io)** | Isolated GM pools + Chainlink Data Streams | Arbitrum / Avalanche / Solana | Oracle-priced execution with dynamic price impact & borrow fees | [Docs](https://docs.gmx.io) |
| **[Jupiter Perps](https://jup.ag/perps)** | Peer-to-pool (JLP multi-asset liquidity pool) | Solana | Deep SOL/ETH/BTC liquidity with hourly utilization borrow rates | [Docs](https://station.jup.ag/guides/perpetual-exchange/overview) |
| **[Drift Protocol](https://app.drift.trade)** | Hybrid DLOB + JIT auctions + DAMM | Solana | Cross-margin spot, lending, and perpetual futures | [Docs](https://docs.drift.trade) |
| **[Ostium](https://app.ostium.io)** | RWA-native oracle/pool perp engine | Arbitrum One (USDC) | Built specifically for FX, commodities (gold/oil), indices & US equities | [Docs](https://ostium-labs.gitbook.io/ostium-docs) |
| **[Vest Exchange](https://trade.vestmarkets.com)** | ZK-verified risk engine | Arbitrum / Vest Rollup | 24/7 crypto, FX, and US equity perpetuals | [Docs](https://docs.vestmarkets.com) |
| **[Variational (Omni)](https://omni.variational.io)** | Bilateral RFQ liquidity engine | Arbitrum One (USDC) | Zero explicit trading fee (spread quoted directly in RFQ) | [Docs](https://docs.variational.io) |

### Headless Shared Liquidity Backends

- **[Orderly Network](https://orderly.network)** — Omnichain shared CLOB infrastructure powering independent broker frontends across EVM L2s and Solana ([Docs](https://orderly.network/docs)).

---

## Layer 2 — Builder Frontends, Pro Terminals & Aggregators

Machine-readable dataset: [`data/terminals.json`](./data/terminals.json)

| Terminal / App | Category | Underlying Liquidity | Fee Mechanism | Core Focus |
|---|---|---|---|---|
| **[fomo](https://fomo.family)** | Consumer Mobile / Web Terminal | Hyperliquid | Hyperliquid Builder Code (`ApproveBuilderFee`) | Mobile-first consumer UX & social discovery |
| **[Based (BasedApp)](https://basedapp.io)** | Mobile & Web Terminal | Hyperliquid | Hyperliquid Builder Code (`ApproveBuilderFee`) | Retail mobile trading & consumer ecosystem |
| **[Insilico Terminal](https://insilicoterminal.com)** | Pro Desktop / Web Workstation | Hyperliquid + CEXs/DEXs | Builder Code / multi-exchange API | Hotkeys, scaled/chase/TWAP execution |
| **[Dexari](https://dexari.com)** | Mobile / Web Terminal | Hyperliquid | Hyperliquid Builder Code (`ApproveBuilderFee`) | Self-custodial mobile-native trading interface |
| **[Bullpen](https://bullpen.fi)** | Trading & Discovery Terminal | Hyperliquid + on-chain spot | Hyperliquid Builder Code (`ApproveBuilderFee`) | Fast multi-market discovery & retail execution |
| **[PVP.trade](https://pvp.trade)** | Telegram & Social Trading Bot | Hyperliquid | Hyperliquid Builder Code (`ApproveBuilderFee`) | Group-chat trading & social leaderboards |
| **[WOOFi Pro](https://dex.woo.org)** | Broker Perp Frontend | Orderly Network | Orderly Broker Fee Schedule | CEX-style UI backed by Orderly omnichain CLOB |
| **[VOOI](https://vooi.io)** | Cross-DEX Perp Aggregator | Hyperliquid, Orderly, Ostium, GMX, KiloEx | Underlying venue fees + router | Chain-abstracted multi-DEX order routing |
| **Phantom / Rabby / MetaMask Perps** | Embedded Wallet Perps | Hyperliquid | Hyperliquid Builder Code (`ApproveBuilderFee`) | Native perpetual trading inside crypto wallets |

> Use [`tools/check-builder-fee.mjs`](./tools/check-builder-fee.mjs) to inspect a wallet's live effective fee rate (`userFees`) and check its approved `maxBuilderFee` cap for any builder address.

---

## 24/7 On-Chain Stocks, Commodities & Pre-IPO Perps (RWA)

On-chain perpetuals now cover US equities, indices, commodities, FX, and pre-IPO valuations 24/7:

- **Hyperliquid HIP-3 Builder-Deployed Perps** — Permissionless perp deployers on HyperCore including **`xyz` (XYZ)** (150+ USDC-settled stocks, indices, commodities & FX such as `xyz:NVDA`, `xyz:MU`, `xyz:SP500`, `xyz:GOLD`), **`flx` (Felix Exchange)** (equities & commodities), and **`vntl` (Ventuals)** (pre-IPO markets such as `vntl:SPACEX`, `vntl:OPENAI`, `vntl:ANTHROPIC`). Run `npm run stocks` to scan all live deployers and contracts.
- **[Ostium](https://app.ostium.io)** — Arbitrum perpetuals focused on FX, commodities, indices, and US stocks with TradFi market-hour rules.
- **[Vest Exchange](https://trade.vestmarkets.com)** — 24/7 equity and crypto perpetuals settled via ZK risk proofs.
- **[Lighter](https://app.lighter.xyz)** — Select equity, index, and FX perpetuals on Ethereum ZK-rollup.

Reference specs: [HIP-3 Stock Perpetuals & Growth Mode Guide](https://perpstarter.com/markets/stocks) · [xyz:MU (Micron) Contract Spec Breakdown](https://perpstarter.com/markets/mu)

---

## Open-Source CLI Market Data Toolkit (`tools/`)

Zero external dependencies — requires only **Node.js `>=18`** and queries free public API endpoints (no API key required).

```bash
git clone https://github.com/m1hawk/awesome-perp-dex.git
cd awesome-perp-dex

# 1. Live perp volume, open interest & extreme annualized funding APRs
npm run markets

# 2. Live L2 order-book VWAP slippage, Tier 0 fees & 0%-fee break-even math
node tools/check-slippage.mjs BTC 50000
node tools/check-slippage.mjs xyz:MU 10000

# 3. Scan all live HIP-3 on-chain stock, commodity & pre-IPO contracts (supports --csv / --json)
node tools/scan-rwa-stocks.mjs --limit 25

# 4. Audit a wallet's effective Hyperliquid fee rate & approved Builder Fee cap
node tools/check-builder-fee.mjs 0xYourWalletAddress 0xBuilderAddress

# 5. Print Layer 1 (Primary Venues) vs. Layer 2 (Builder Terminals) matrix
npm run venues
```

### Sample Output (`node tools/check-slippage.mjs BTC 50000`)

```text
Live L2 Execution & Cost Breakdown — BTC ($50,000 Notional)
Fee Mode: Standard Tier 0 (0.045% taker / 0.015% maker)
Best Bid: $48167 | Best Ask: $48168 | Mid: $48167.5000 | Top Spread: 0.21 bps

Estimated 24h Round-Trip Cost Summary (Long Position):
  • Round-trip Taker Fee (Tier 0 base): $45.00 (4.50 bps/leg)
  • Round-trip Maker Fee (Tier 0 base): $15.00 (1.50 bps/leg)
  • Observed L2 Market-Order Slippage : $2.42 (0.48 bps round-trip)
  • 24h Funding at current 1h rate    : +$14.03 (0.00117%/hr = 10.24% APR)
  • Break-even vs. 0%-fee venue       : A 0%-fee venue must avoid >4.50 bps extra spread/slippage per leg to beat Tier 0 taker.
```

---

## Third-Party Analytics, Explorers & Research Dashboards

### Cross-Venue Derivatives, Volume & Funding Analytics
- **[DefiLlama Perps](https://defillama.com/perps)** — Real-time 24h/7d/30d trading volume, open interest, and protocol/builder fee revenue across 70+ perpetual DEXs.
- **[CoinGlass](https://www.coinglass.com/)** — Aggregated futures open interest, cross-exchange funding heatmaps, liquidation clusters, and CEX vs. DEX comparisons.
- **[Coinalyze](https://coinalyze.net/)** — Perpetual futures charting with aggregated OI, Cumulative Volume Delta (CVD), liquidations, and historical funding rates.
- **[Velo Data](https://velo.xyz/)** — Derivatives terminal tracking funding APR curves, futures basis, and open interest across CEXs and top perp DEXs.
- **[Laevitas](https://app.laevitas.ch/)** — Quantitative crypto derivatives analytics spanning perpetual funding spreads and options surfaces.
- **[Token Terminal](https://tokenterminal.com/)** — Standardized protocol financials, fee revenue, and valuation metrics for DeFi derivatives protocols.
- **[Dune Analytics](https://dune.com/)** — Community SQL dashboards for perpetual DEX market share, bridge inflows, and active wallet retention.

### On-Chain CLOB Trackers & Block Explorers
- **[Hyperdash](https://hyperdash.com/)** — Wallet PnL tracking, smart-money cohorts, open positions, and liquidation heatmaps for Hyperliquid traders.
- **[ASXN Data (Hyperscreener)](https://data.asxn.xyz/dashboard/hyperliquid-ecosystem)** — Macro ecosystem dashboard tracking HyperCore volume, HIP-3 markets, builder-code revenue, and validator staking.
- **[HypurrScan](https://hypurrscan.io/)** — Native Layer 1 explorer for HyperCore blocks, transactions, TWAP orders, Dutch token auctions, and staking events.
- **[Purrsec](https://purrsec.com/)** — Block explorer and contract inspection tool for HyperEVM and HyperCore.

### Fee Schedules, Funding Math & Venue Benchmarks
- **[PerpStarter](https://perpstarter.com/)** — Primary-source maker/taker fee tables, annualized funding formulas, HIP-3 equity contract specs, and 100-point venue comparisons.

---

## Official SDKs & Public Market Data APIs

- **[hyperliquid-python-sdk](https://github.com/hyperliquid-dex/hyperliquid-python-sdk)** — Official Python SDK for Hyperliquid trading and `/info` queries.
- **[hyperliquid-rust-sdk](https://github.com/hyperliquid-dex/hyperliquid-rust-sdk)** — Official Rust SDK for low-latency execution.
- **[nktkas/hyperliquid](https://github.com/nktkas/hyperliquid)** — Widely used community TypeScript SDK with full REST and WebSocket support.
- **[Lighter API & Developer Docs](https://docs.lighter.xyz/developers)** — WASM signer, TypeScript SDK, REST/WebSocket feeds, and account-tier endpoints.
- **[Orderly Network SDKs](https://orderly.network/docs)** — React hooks, TypeScript/Python connectors, and omnichain CLOB APIs.
- **[dYdX v4 Clients](https://docs.dydx.exchange)** — Python, TypeScript, and Rust clients for the dYdX Cosmos chain.
- **[Drift Protocol SDK](https://docs.drift.trade)** — TypeScript and Python SDKs for Solana DLOB/JIT execution.
- **[GMX Synthetics Contracts & SDK](https://docs.gmx.io)** — Arbitrum/Avalanche GMX v2 smart contracts and Subsquid/Subgraph feeds.

---

## Primary Docs, Fee Verification & Execution References

- [Hyperliquid Official Fee & Tier Documentation](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)
- [Hyperliquid Official Builder Codes Specification](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)
- [Lighter Official Trading Fees & Account Types](https://docs.lighter.xyz/trading/trading-fees)
- [Lighter Official Referral Program Rules](https://docs.lighter.xyz/programs/referral-program)
- [Hyperliquid 7-Tier Fee Schedule & 0.5 BTC 24h Cost Math](https://perpstarter.com/dex/hyperliquid/fees)
- [Hyperliquid vs. Lighter: 0% Standard vs. Order-Book Depth & 300ms Latency](https://perpstarter.com/compare/hyperliquid-vs-lighter)
- [Perp DEX Verification & 100-Point Scoring Methodology](https://perpstarter.com/methodology)
- [Hyperliquid Mobile PWA Setup & Fake App Checks](https://perpstarter.com/dex/hyperliquid/app)
- [Hyperliquid US & Regional Availability Reference](https://perpstarter.com/dex/hyperliquid/us-availability)

---

## Contributing

Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) before opening a PR. Every venue or frontend addition must specify whether it operates **Layer 1 primary liquidity** or **Layer 2 builder/broker routing** with clean, non-affiliate URLs.

## License

[MIT](./LICENSE) — Data and scripts are provided for informational and research purposes only and do not constitute financial advice.
