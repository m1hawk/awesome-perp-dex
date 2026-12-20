<div align="center">

**English** · [简体中文](./README.zh-CN.md) · [한국어](./README.ko.md)

Web Page: **[English](https://m1hawk.github.io/awesome-perp-dex/)** · [简体中文](https://m1hawk.github.io/awesome-perp-dex/zh/) · [한국어](https://m1hawk.github.io/awesome-perp-dex/ko/)

</div>

# Awesome Perp DEX [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

Side-by-side maker/taker fees and 30-day volume for major perp DEXs, separated from the third-party terminals, mobile apps, and wallets that route orders into them. Includes 30-day trader win-rate data across Hyperliquid frontends and local Node.js scripts for checking live order-book slippage and extra builder fees.

- **Web version (with tag filters)**: [m1hawk.github.io/awesome-perp-dex](https://m1hawk.github.io/awesome-perp-dex/)
- **Raw JSON data**: [`data/venues.json`](./data/venues.json) · [`data/terminals.json`](./data/terminals.json) · [`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json)
- **No referral links**: Every link points straight to the official app or docs (see [`CONTRIBUTING.md`](./CONTRIBUTING.md)).

---

## Contents

- [DEXs vs. Trading Terminals: Why They Are Listed Separately](#dexs-vs-trading-terminals-why-they-are-listed-separately)
- [Perp DEX Fees & 30d Volume](#perp-dex-fees--30d-volume)
- [Terminal Win-Rate Ranking (30d Profitable Traders %)](#terminal-win-rate-ranking-30d-profitable-traders-)
- [Trading Terminals, Apps & Wallets (38 Tools)](#trading-terminals-apps--wallets-39-tools)
- [24/7 On-Chain Stocks, Commodities & Pre-IPO Perps](#247-on-chain-stocks-commodities--pre-ipo-perps)
- [Open-Source Market Scripts (`tools/`)](#open-source-market-scripts-tools)
- [Dashboards, Explorers & Fee Guides](#dashboards-explorers--fee-guides)
- [Official SDKs & Public APIs](#official-sdks--public-apis)
- [Docs & Fee References](#docs--fee-references)

---

## DEXs vs. Trading Terminals: Why They Are Listed Separately

On-chain perpetual products fall into two buckets that behave very differently:

1. **Perp DEX Protocols** — Exchanges that run their own order book, RFQ desk, or liquidity pool (Hyperliquid, Lighter, Variational, Aster, edgeX, GRVT, GMX v2, Orderly Network, etc.).
2. **Trading Terminals, Mobile Apps & Wallets** — Frontends like `fomo`, `MetaScalp`, `Insilico`, `Hyperdash`, `Liquid`, `Phantom`, or `MetaMask` that send your orders into an underlying DEX.

Two things worth knowing before picking a frontend:
- **Extra per-fill fees**: Trading on Hyperliquid's official web app adds `0%` frontend fee. Third-party terminals and built-in wallet perp tabs use [Hyperliquid Builder Codes](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes) and typically add anywhere from `0.008%` to `0.100%` on top of base trading fees.
- **Same backend risk**: Splitting funds across three apps that all route to the same underlying DEX does not spread out matching-engine, validator, or bridge risk.

---

## Perp DEX Fees & 30d Volume

30-day volume snapshot from [DefiLlama Perps](https://defillama.com/perps) (`2026-12-09`). Maker/taker numbers are base Tier 0 / Tier 1 rates from each protocol's docs, before any volume discounts or external frontend fees.

| DEX | Model | Chain | Maker | Taker | 30d Volume | Funding | Notes | Docs |
|---|---|---|---|---|---|---|---|---|
| **[Hyperliquid](https://app.hyperliquid.xyz)** | Orderbook (L1) | Hyperliquid L1 (Arbitrum USDC) | `0.0150%` | `0.0450%` | **`$345.24B`** | 1h | Base tier, `$0` order gas; HIP-3 stock perps `~0.0045%–0.0090%` taker | [Docs](https://hyperliquid.gitbook.io/hyperliquid-docs) |
| **[Lighter](https://app.lighter.xyz)** | Orderbook (ZK) | Ethereum ZK-Rollup (USDC) | `0.0000%` | `0.0000%` | **`$88.95B`** | 1h | Standard (`300ms` taker delay, `0.01%` TWAP/RFQ); Premium `0.004%` / `0.028%` | [Docs](https://docs.lighter.xyz) |
| **[Variational (Omni)](https://omni.variational.io)** | RFQ | Arbitrum One (USDC) | `0.0000%` | `0.0000%` | **`$67.44B`** | Varies | No explicit fee; execution cost is built into the RFQ bid-ask spread | [Docs](https://docs.variational.io) |
| **[Aster](https://www.asterdex.com)** | Orderbook (Multi-Chain) | BNB / ETH / ARB / SOL | `0.0000%` | `0.0400%` | **`$63.29B`** | 8h | Pro Mode majors (Group B alts `0%` / `0.10%`; RWA perps `0%` / `0.0125%`) | [Docs](https://docs.asterdex.com) |
| **[edgeX](https://pro.edgex.exchange)** | Orderbook (ZK) | Ethereum L2 ZK (StarkEx / EDGE) | `0.0120%` | `0.0380%` | **`$25.11B`** | 4h / 8h | Base non-VIP (`0.012%–0.015%` maker / `0.038%` taker; VIP discounts) | [Docs](https://edgex-1.gitbook.io/edgex-documentation) |
| **[GRVT](https://grvt.io)** | Orderbook (ZK) | ZKsync Validium (Ethereum L2) | `-0.0001%` | `0.0450%` | **`$15.26B`** | 8h | Starts with `0.01 bp` maker rebate (scales to `-0.003%` / `0.024%`) | [Docs](https://help.grvt.io) |
| **[GMX v2](https://app.gmx.io)** | Liquidity Pool | Arbitrum / Avalanche / Solana | `0.0400%` | `0.0600%` | **`$13.43B`** | Continuous | `0.04%` if trade balances OI, `0.06%` if it skews OI, plus borrow fee & impact | [Docs](https://docs.gmx.io) |
| **[ApeX Protocol (Omni)](https://omni.apex.exchange)** | Orderbook (ZK) | Arbitrum / BNB / ETH / Mantle | `0.0200%` | `0.0500%` | **`$12.02B`** | 1h / 8h | Omni base tier, `$0` execution gas (VIP maker drops to `0%`) | [Docs](https://apex-pro.gitbook.io) |
| **[Jupiter Perps](https://jup.ag/perps)** | Liquidity Pool | Solana (JLP Pool) | `0.0600%` | `0.0600%` | **`$11.91B`** | 1h borrow | Flat `0.06%` open/close fee plus price impact & hourly JLP borrow fee | [Docs](https://station.jup.ag/guides/perpetual-exchange/overview) |
| **[Extended](https://extended.exchange)** | Orderbook (ZK) | Starknet (USDC) | `0.0000%` | `0.0350%` | **`$4.05B`** | 1h | Base crypto tier; RWA perps `0.015%` taker; rebates for active makers | [Docs](https://docs.extended.exchange) |
| **[Vest Exchange](https://trade.vestmarkets.com)** | ZK Risk Engine | Arbitrum / Vest Rollup | `0.0000%` | `0.0100%` | **`$2.66B`** | 1h | `0%` maker / `0.01%` standard taker (`0.0025%` on select US equity indices) | [Docs](https://docs.vestmarkets.com) |
| **[Orderly Network](https://orderly.network)** | Shared Orderbook | Orderly Chain (EVM + Solana) | `0.0000%` | `0.0300%` | **`$1.23B`** | 8h | Protocol base tier; retail fees depend on which broker frontend you use | [Docs](https://orderly.network/docs) |
| **[dYdX v4](https://dydx.trade)** | Orderbook (L1) | dYdX Chain (Cosmos USDC) | `0.0100%` | `0.0500%` | **`$1.01B`** | 1h | Base tier; higher volume tiers unlock maker rebates up to `-0.011%` | [Docs](https://docs.dydx.exchange) |
| **[Paradex](https://app.paradex.trade)** | Orderbook (ZK) | Starknet Appchain (USDC) | `0.0000%` | `0.0000%` | **`$147.3M`** | Continuous | `0%` / `0%` on Retail UI; Pro API `-0.005%–0.003%` / `0.02%–0.03%` | [Docs](https://docs.paradex.trade) |
| **[Ostium](https://app.ostium.io)** | RWA Pool | Arbitrum One (USDC) | `0.0300%` | `0.0600%` | **`$137.5M`** | Rollover | `0.03%–0.10%` open fee by asset (`$0` close) + `$0.10` oracle fee & rollover | [Docs](https://ostium-labs.gitbook.io/ostium-docs) |
| **[Drift Protocol](https://app.drift.trade)** | Hybrid CLOB + Pool | Solana | `-0.0020%` | `0.0350%` | **`$11.6M`** | 1h | Base tier pays `-0.002%` maker rebate; taker `0.035%–0.10%` by market | [Docs](https://docs.drift.trade) |

---

## Terminal Win-Rate Ranking (30d Profitable Traders %)

Data from [CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders) (`2026-12-09` snapshot). Filtered to builders with at least **150 active traders** over the last 30 days (excluding small private desks so the percentages stay meaningful).

Desktop execution terminals (`MetaScalp`, `Moonbot`, `Insilico`) and copy/pair tools (`Hyperdash`, `Pear`) show noticeably higher win rates (`23%–50%`) and generally charge lower extra fees (`0.008%–0.05%`), while built-in wallet perp tabs (often adding `0.05%–0.10%` per side) and casual mobile apps sit around `9%–22%`.

| # | Terminal / Wallet | Profitable Traders (30d) | 30d Volume | Active Traders | Extra Fee | Type | On-Chain Data |
|---:|---|---:|---:|---:|---:|---|---|
| **1** | **MetaScalp** | **`50%`** | `$365.87M` | `882` | `0.020%` | `Pro Terminal` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xa9ab442f9dfe752dc74b666c41e7a0498baf8687) |
| **2** | **Moonbot** | **`44%`** | `$509.58M` | `177` | `0.015%` | `Pro Terminal`, `Agent Trading` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xb84c7fb41ee7d8781e2b0d59eed2accd2ae99533) |
| **3** | **Hyperdash** | **`37%`** | `$3.62B` | `1,334` | `0.050%` | `Copy Trading`, `Pro Terminal` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xe966a12bf7b93838096e4519a684519ab22df618) |
| **4** | **Entropy.io** | **`30%`** | `$370.73M` | `5,556` | `0.008%` | `Pro Terminal` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xcd254d2a328f7f67c7c6fef930a4757516f7b601) |
| **5** | **Pear Protocol** | **`28%`** | `$53.27M` | `261` | `0.060%` | `Pro Terminal` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x3dca96c1facc33d41c71488662817c70a626ac9d) |
| **6** | **Axiom** | **`25%`** | `$731.99M` | `2,356` | `0.024%` | `Pro Terminal`, `Aggregator` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x1cc34f6af34653c515b47a83e1de70ba9b0cda1f) |
| **7** | **Tria** | **`25%`** | `$77.12M` | `385` | `0.050%` | `Mobile`, `Wallet Perps` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x9f83fe01f4a62d44e8ca471e2eeb42b5c05531d9) |
| **8** | **Insilico Terminal** | **`23%`** | `$2.51B` | `623` | `0.010%` | `Pro Terminal` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x2868fc0d9786a740b491577a43502259efa78a39) |
| **9** | **NEAR.com** | **`23%`** | `$160.91M` | `508` | `0.070%` | `Wallet Perps` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xf85a61857c0682b9b59d562310df106b4f785688) |
| **10** | **fomo** | **`22%`** | `$8.98B` | `30,945` | `0.050%` | `Mobile`, `Copy Trading` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x2a2b6b093a9813fbd8cddae800c3d17d46460d17) |
| **11** | **Phantom** | **`22%`** | `$3.66B` | `44,155` | `0.050%` | `Wallet Perps`, `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xb84168cf3be63c6b8dad05ff5d755e97432ff80b) |
| **12** | **Trust Wallet** | **`22%`** | `$3.36B` | `15,266` | `0.100%` | `Wallet Perps`, `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x5af1b5f44207784dcb850bbb4143c5dcd1885f71) |
| **13** | **MetaMask** | **`22%`** | `$1.74B` | `12,977` | `0.100%` | `Wallet Perps`, `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xe95a5e31904e005066614247d309e00d8ad753aa) |
| **14** | **Rabby Wallet** | **`21%`** | `$2.22B` | `6,413` | `0.040%` | `Wallet Perps` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xad9be64fd7a35d99a138b87cb212baefbcdcf045) |
| **15** | **OneKey** | **`21%`** | `$708.28M` | `912` | `0.080%` | `Wallet Perps`, `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x9b12e858da780a96876e3018780cf0d83359b0bb) |
| **16** | **Rainbow Wallet** | **`21%`** | `$105.01M` | `617` | `0.050%` | `Wallet Perps`, `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x60dc8e3dad2e4e0738e813b9cb09b9c00b5e0fc9) |
| **17** | **Liquid** | **`20%`** | `$1.54B` | `4,986` | `0.045%` | `Mobile`, `Aggregator` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x6d4e7f472e6a491b98cbeed327417e310ae8ce48) |
| **18** | **Bitget Wallet** | **`20%`** | `$587.56M` | `2,037` | `0.100%` | `Wallet Perps`, `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xdf39721d2c4fc0fedc92c68e3879ba594bb64750) |
| **19** | **Blockchain.com** | **`20%`** | `$243.58M` | `548` | `0.000%` | `Wallet Perps`, `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xdbc27ea7aa99274026404b2fa21114815d9997a6) |
| **20** | **Dexly** | **`20%`** | `$91.95M` | `182` | `0.050%` | `Pro Terminal` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x22047776933bc123d0602ed17aaf0d2f5647df0c) |
| **21** | **Legend** | **`19%`** | `$152.50M` | `3,487` | `0.050%` | `Mobile`, `Copy Trading` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x4e65de9ca0abe3d36f7e3d7a7ce9f0dbe406a412) |
| **22** | **Invo** | **`18%`** | `$1.32B` | `31,519` | `0.035%` | `Mobile`, `Copy Trading` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x557edb253b1d7ed5f15b248a5a3fd919fa5d3c81) |
| **23** | **Coinbase Wallet** | **`17%`** | `$572.37M` | `3,131` | `0.085%` | `Wallet Perps`, `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x5aafc1f252d544f744d17a4e734afd6efc47ede4) |
| **24** | **Mass** | **`11%`** | `$65.67M` | `266` | `0.055%` | `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0xf944069b489f1ebff4c3c6a6014d58cbef7c7009) |
| **25** | **Dreamcash** | **`10%`** | `$43.52M` | `1,032` | `0.045%` | `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x4950994884602d1b6c6d96e4fe30f58205c39395) |
| **26** | **Based (BasedApp)** | **`9%`** | `$150.45M` | `1,993` | `0.025%` | `Mobile` | [HyperTracker](https://app.coinmarketman.com/hypertracker/builder/0x1924b8561eef20e70ede628a296175d358be80e5) |

---

## Trading Terminals, Apps & Wallets (39 Tools)

Filter interactively on the [web page](https://m1hawk.github.io/awesome-perp-dex/#terminals) or locally via CLI (`node tools/compare-venues.mjs --terminals --tag "Agent Trading"`).

| App / Terminal | Tags | Routes To | Notes |
|---|---|---|---|
| **[fomo](https://fomo.family)** | `Mobile`, `Copy Trading` | Hyperliquid | Mobile perp app with live trade feeds and popular trader leaderboards (`+0.05%` fee) |
| **[Liquid](https://www.liquid.trade)** | `Mobile`, `Aggregator` | Hyperliquid | Mobile and desktop app for crypto, US stock perps, and commodities (`+0.045%` fee) |
| **[Based (BasedApp)](https://basedapp.io)** | `Mobile` | Hyperliquid | Mobile trading app paired with a Visa card and direct fiat off-ramp (`+0.025%` fee) |
| **[Invo](https://invoapp.com)** | `Mobile`, `Copy Trading` | Hyperliquid | High-traffic mobile social and copy-trading app on Hyperliquid (`+0.035%` fee) |
| **[Dexari](https://dexari.com)** | `Mobile` | Hyperliquid | Native iOS and Android self-custody app for Hyperliquid perps and spot |
| **[Legend](https://legend.xyz)** | `Mobile`, `Copy Trading` | Hyperliquid | Social mobile app centered around trading with friends and sharing live PnL (`+0.05%` fee) |
| **[Stack (Lootbase)](https://lootbase.com)** | `Mobile`, `Copy Trading` | Hyperliquid | Mobile app combining Hyperliquid perps, memecoins, and one-tap copy trading |
| **[Mass](https://mass.money)** | `Mobile` | Hyperliquid | Mobile trading app for crypto and on-chain stock perps (`+0.055%` fee) |
| **[Dreamcash](https://dreamcash.xyz)** | `Mobile` | Hyperliquid | Simplified mobile trading interface for retail perp traders (`+0.045%` fee) |
| **[Okto](https://okto.tech)** | `Mobile`, `Wallet Perps` | Hyperliquid | Mobile wallet that abstracts gas and bridging while routing perps to Hyperliquid |
| **[Tria](https://app.tria.so)** | `Mobile`, `Wallet Perps` | Hyperliquid | Multi-chain wallet with built-in Hyperliquid perps and a spend card (`+0.05%` fee) |
| **[TabTrader](https://tabtrader.com)** | `Mobile`, `Pro Terminal` | Hyperliquid, dYdX, CEXs | Multi-exchange mobile and web charting terminal with price alerts and direct orders |
| **[Insilico Terminal](https://insilicoterminal.com)** | `Pro Terminal` | Hyperliquid, CEXs/DEXs | Fast desktop/web terminal with hotkeys, chase orders, scaled limits, and TWAP (`+0.01%` fee) |
| **[MetaScalp](https://metascalp.io)** | `Pro Terminal` | Hyperliquid, CEXs | Desktop DOM order-book scalping terminal with cluster tape and heatmaps (`+0.02%` fee) |
| **[Moonbot](https://moonbot.pro)** | `Pro Terminal`, `Agent Trading` | Hyperliquid, CEXs | Tick-chart desktop terminal with built-in rule-based auto-trading bots (`+0.015%` fee) |
| **[Axiom](https://axiom.trade)** | `Pro Terminal`, `Aggregator` | Hyperliquid, Solana Spot | High-speed web terminal pairing Solana spot discovery with Hyperliquid perps (`+0.024%` fee) |
| **[Entropy.io](https://entropy.io)** | `Pro Terminal` | Hyperliquid | Low-markup trading interface on Hyperliquid (`+0.008%` fee) |
| **[Pear Protocol](https://pear.garden)** | `Pro Terminal` | Hyperliquid, GMX, SYMMIO | Simultaneous long/short pair trading and sector basket execution (`+0.06%` fee) |
| **[Tealstreet](https://tealstreet.io)** | `Pro Terminal` | Hyperliquid, dYdX, CEXs | Customizable hotkey and multi-account futures terminal |
| **[Bullpen](https://bullpen.fi)** | `Pro Terminal`, `Mobile` | Hyperliquid, On-Chain Spot | Web and mobile terminal combining on-chain spot tokens with Hyperliquid perps |
| **[Dexly](https://dexly.trade)** | `Pro Terminal` | Hyperliquid | Lightweight web frontend routed to Hyperliquid (`+0.05%` fee) |
| **[Hyperdash](https://hyperdash.com)** | `Copy Trading`, `Pro Terminal` | Hyperliquid | Tracks profitable Hyperliquid wallets, open positions, and direct copy trading (`+0.05%` fee) |
| **[Copin.io](https://app.copin.io)** | `Copy Trading`, `Aggregator` | Hyperliquid, GMX, dYdX, Kwenta | Analyzes trader win rates across multiple perp DEXs and mirrors positions automatically |
| **[PVP.trade](https://pvp.trade)** | `Telegram Bot`, `Copy Trading` | Hyperliquid | Telegram group-chat perp bot with one-click copy/counter-trade and group leaderboards |
| **[VOOI](https://vooi.io)** | `Aggregator` | Hyperliquid, Orderly, Ostium, GMX, KiloEx | Routes perp orders across multiple DEXs from one unified balance without manual bridging |
| **[MUX Protocol](https://app.mux.network)** | `Aggregator` | MUX Pool, GMX, Gains Network | Compares liquidity pools across Arbitrum and other EVM chains to pick the lowest-cost route |
| **[LogX](https://app.logx.trade)** | `Aggregator`, `Orderly Broker` | Orderly Network, Cross-Chain | Multi-chain perp router and trading frontend backed by Orderly and external liquidity |
| **[WOOFi Pro](https://pro.woo.org)** | `Orderly Broker`, `Mobile` | Orderly Network | Order-book perp frontend by WOO, settled on Orderly's shared book |
| **[Raydium Perps](https://perp.raydium.io)** | `Orderly Broker` | Orderly Network | Solana-native perp frontend settled via Orderly's shared order book |
| **[HeyAnon](https://heyanon.ai)** | `Agent Trading` | Hyperliquid, GMX, Multi-Chain | Chat and MCP interface for placing perp orders with preset size and leverage limits |
| **[Almanak](https://almanak.co)** | `Agent Trading` | Hyperliquid, EVM DeFi | Developer framework for running automated Hyperliquid strategies via agent wallets |
| **[Cod3x](https://cod3x.org)** | `Agent Trading`, `Pro Terminal` | Hyperliquid, Multi-Chain | Low-code terminal for building and running event-triggered automated perp strategies |
| **[Giza](https://gizatech.xyz)** | `Agent Trading` | Hyperliquid, EVM DeFi | Automated trading agents using scoped session keys (trade-only, no withdrawal rights) |
| **[Vesper by SypherScore](https://sypherscore.com/vesper)** | `Agent Trading` | Hyperliquid, Lighter, Ondo Perps, Multi-DEX | Browser-based market-making and delta-neutral bot across Hyperliquid HIP-3, Lighter, and RWA perp DEXs using trade-only keys |
| **[compi](https://trade.compi.ai)** | `Aggregator`, `Agent Trading` | Hyperliquid, Aster, Lighter, Uniswap spot | Web app to compare the same market across venues, then trade from one screen, with a hosted MCP server for your own AI agent. Builder fee: 0.02% on agent orders (drops with 30 day volume to 0%), 0% on manual trades, 0% for life for S+ waitlist members |
| **[Rabby Wallet](https://rabby.io)** | `Wallet Perps` | Hyperliquid | Built-in Hyperliquid perps inside Rabby browser/mobile wallet (`+0.04%` extra fee) |
| **[Phantom](https://phantom.com)** | `Wallet Perps`, `Mobile` | Hyperliquid | Built-in perps tab inside Phantom wallet; largest wallet trader base (`+0.05%` extra fee) |
| **[MetaMask](https://metamask.io)** | `Wallet Perps`, `Mobile` | Hyperliquid | In-wallet perp trading routed to Hyperliquid (`+0.10%` extra fee per side) |
| **[Trust Wallet](https://trustwallet.com)** | `Wallet Perps`, `Mobile` | Hyperliquid | In-wallet perp trading inside Trust Wallet (`+0.10%` extra fee per side) |

> Run [`tools/check-builder-fee.mjs`](./tools/check-builder-fee.mjs) to check what extra builder fee cap your wallet has approved for any frontend.

---

## 24/7 On-Chain Stocks, Commodities & Pre-IPO Perps

Several perp DEXs now list US equities, stock indices, metals, FX, and pre-IPO valuations around the clock:

- **Hyperliquid HIP-3 Markets** — Permissionless perp deployers including **`xyz`** (150+ USDC-settled stocks, indices, commodities & FX like `xyz:NVDA`, `xyz:MU`, `xyz:SP500`, `xyz:GOLD`), **`flx` (Felix Exchange)**, and **`vntl` (Ventuals)** (pre-IPO markets such as `vntl:SPACEX`, `vntl:OPENAI`, `vntl:ANTHROPIC`). Run `npm run stocks` to list all live contracts.
- **[Ostium](https://app.ostium.io)** — Arbitrum perpetuals built around FX, gold, oil, indices, and US stocks.
- **[Vest Exchange](https://trade.vestmarkets.com)** — 24/7 US equity and crypto perps (`0%` maker / `0.01%` taker).
- **[Aster](https://www.asterdex.com)** & **[Extended](https://extended.exchange)** — Dedicated lower-fee RWA perp tiers (`0.0125%` and `0.0150%` taker).
- **[Lighter](https://app.lighter.xyz)** — Select stock, index, and FX perps on Ethereum ZK-rollup.

Contract specs: [24/7 On-Chain US Stock Perps Guide](https://perpstarter.com/markets/stocks)

---

## Open-Source Market Scripts (`tools/`)

Requires only **Node.js `>=18`** (no npm install, no API key). Queries public exchange endpoints directly:

```bash
git clone https://github.com/m1hawk/awesome-perp-dex.git
cd awesome-perp-dex

# Live perp volume, open interest & extreme funding rates
npm run markets

# Live L2 order-book slippage & 24h holding cost for a given order size
node tools/check-slippage.mjs BTC 50000
node tools/check-slippage.mjs xyz:MU 10000

# List active HIP-3 on-chain stock, commodity & pre-IPO perps (--csv / --json)
node tools/scan-rwa-stocks.mjs --limit 25

# Check a wallet's Hyperliquid fee tier & approved extra builder fee cap
node tools/check-builder-fee.mjs 0xYourWalletAddress 0xBuilderAddress

# Print DEX fee/volume table or filter terminals by tag
npm run venues
node tools/compare-venues.mjs --terminals --tag "Agent Trading"

# Print 30d terminal win-rate ranking
npm run ranking
```

---

## Dashboards, Explorers & Fee Guides

### Volume, Funding & Builder Trackers
- **[CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders)** — Live Hyperliquid builder revenue, 30d volume, active trader counts, and profitable user ratios.
- **[DefiLlama Perps](https://defillama.com/perps)** — 24h/7d/30d trading volume, open interest, and protocol revenue across 200+ perp DEXs.
- **[CoinGlass](https://www.coinglass.com/)** — Aggregated open interest, cross-exchange funding heatmaps, and liquidation clusters.
- **[Coinalyze](https://coinalyze.net/)** — Perpetual futures charts with aggregated OI, CVD, liquidations, and funding history.
- **[Velo Data](https://velo.xyz/)** — Funding rate curves, futures basis, and OI comparisons across CEXs and top DEXs.
- **[Laevitas](https://app.laevitas.ch/)** — Perpetual funding spreads and crypto options analytics.
- **[Token Terminal](https://tokenterminal.com/)** — Protocol fee revenue and valuation metrics for DeFi derivatives.
- **[Dune Analytics](https://dune.com/)** — Community SQL dashboards tracking DEX market share and bridge flows.

### Hyperliquid Trackers & Block Explorers
- **[Hyperdash](https://hyperdash.com/)** — Wallet PnL cohorts, whale positions, copy trading, and liquidation heatmaps.
- **[ASXN Data (Hyperscreener)](https://data.asxn.xyz/dashboard/hyperliquid-ecosystem)** — HyperCore volume, HIP-3 markets, builder revenue, and staking metrics.
- **[HypurrScan](https://hypurrscan.io/)** — Block, transaction, TWAP, and auction explorer for HyperCore L1.
- **[Purrsec](https://purrsec.com/)** — Block and contract explorer for HyperEVM and HyperCore.

### Fee Breakdowns & Cost Comparisons
- **[PerpStarter](https://perpstarter.com/)** — Side-by-side perp DEX fee schedules, funding rate math, and real-order cost breakdowns.

---

## Official SDKs & Public APIs

- **[hyperliquid-python-sdk](https://github.com/hyperliquid-dex/hyperliquid-python-sdk)** — Official Python SDK for Hyperliquid trading and `/info` queries.
- **[hyperliquid-rust-sdk](https://github.com/hyperliquid-dex/hyperliquid-rust-sdk)** — Official Rust SDK for low-latency execution.
- **[nktkas/hyperliquid](https://github.com/nktkas/hyperliquid)** — Popular community TypeScript SDK with full REST and WebSocket support.
- **[Lighter Developer Docs](https://docs.lighter.xyz/developers)** — WASM signer, TypeScript SDK, REST/WebSocket feeds, and account-tier endpoints.
- **[Orderly Network SDKs](https://orderly.network/docs)** — React hooks, TypeScript/Python connectors, and shared order-book APIs.
- **[dYdX v4 Clients](https://docs.dydx.exchange)** — Python, TypeScript, and Rust clients for dYdX Chain.
- **[Drift Protocol SDK](https://docs.drift.trade)** — TypeScript and Python SDKs for Solana DLOB/JIT trading.
- **[GMX Synthetics Contracts & SDK](https://docs.gmx.io)** — Arbitrum/Avalanche GMX v2 smart contracts and Subsquid/Subgraph feeds.

---

## Docs & Fee References

- [Hyperliquid Fee & Tier Docs](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)
- [Hyperliquid Builder Codes Spec](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)
- [Lighter Trading Fees & Account Types](https://docs.lighter.xyz/trading/trading-fees)
- [Lighter Referral Program Rules](https://docs.lighter.xyz/programs/referral-program)
- [Hyperliquid Fee Schedule & 0.5 BTC Cost Breakdown](https://perpstarter.com/dex/hyperliquid/fees)
- [How Perp DEX Costs Are Tested](https://perpstarter.com/methodology)

---

## License

[MIT](./LICENSE) — Informational only, not financial advice.
