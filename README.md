<div align="center">

**English** · [简体中文](./README.zh-CN.md) · [한국어](./README.ko.md)

Web Directory: **[English](https://m1hawk.github.io/awesome-perp-dex/)** · [简体中文](https://m1hawk.github.io/awesome-perp-dex/zh/) · [한국어](https://m1hawk.github.io/awesome-perp-dex/ko/)

</div>

# Awesome Perp DEX [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

A curated open-source directory and **zero-API-key market data CLI toolkit** for decentralized perpetual futures exchanges (Perp DEXs).

Unlike flat directories that mix independent matching engines with frontend wrappers, this repository strictly separates **Layer 1 Primary Liquidity Venues** from **Layer 2 Trading Terminals, Aggregators & AI Agent Interfaces**, benchmarks **exact base maker/taker fees + 30-day trading volume**, and tracks **real on-chain terminal user profitability rankings**.

- **Web directory**: [m1hawk.github.io/awesome-perp-dex](https://m1hawk.github.io/awesome-perp-dex/)
- **Structured datasets**: [`data/venues.json`](./data/venues.json) · [`data/terminals.json`](./data/terminals.json) · [`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json)
- **Editorial policy**: Neutral, primary-source verified, **no referral codes or affiliate links** (see [`CONTRIBUTING.md`](./CONTRIBUTING.md)).

---

## Contents

- [Why Two Layers? Liquidity Engines vs. Trading Terminals](#why-two-layers-liquidity-engines-vs-trading-terminals)
- [Layer 1 — Primary Liquidity Venues (Exact Fees & 30d Volume)](#layer-1--primary-liquidity-venues-exact-fees--30d-volume)
- [Trading Terminal Ranking by Profitable Users %](#trading-terminal-ranking-by-profitable-users-)
- [Layer 2 — Trading Terminals, Aggregators & AI Agent Interfaces (34 Terminals)](#layer-2--trading-terminals-aggregators--ai-agent-interfaces-34-terminals)
- [24/7 On-Chain Stocks, Commodities & Pre-IPO Perps (RWA)](#247-on-chain-stocks-commodities--pre-ipo-perps-rwa)
- [Open-Source CLI Market Data Toolkit (`tools/`)](#open-source-cli-market-data-toolkit-tools)
- [Third-Party Analytics, Explorers & Research Dashboards](#third-party-analytics-explorers--research-dashboards)
- [Official SDKs & Public Market Data APIs](#official-sdks--public-market-data-apis)
- [Primary Docs, Fee Verification & Execution References](#primary-docs-fee-verification--execution-references)
- [Contributing](#contributing)

---

## Why Two Layers? Liquidity Engines vs. Trading Terminals

Modern on-chain perpetual trading splits into two distinct layers:

1. **Layer 1 — Primary Liquidity Venues & Headless Backends**: Protocols operating their own matching engine, liquidity pool, risk/liquidation engine, or shared order book (e.g., Hyperliquid, Lighter, Variational, Aster, edgeX, GRVT, GMX v2, Orderly Network).
2. **Layer 2 — Trading Terminals, Builder Frontends, Aggregators & AI Agents**: Consumer mobile apps, pro desktop workstations, copy-trading terminals, cross-DEX aggregators, autonomous AI agent layers, and embedded wallet interfaces (e.g., `fomo`, `MetaScalp`, `Moonbot`, `Hyperdash`, `Insilico`, `Liquid`, `VOOI`, `HeyAnon`) that route order flow into Layer 1 liquidity.

**Two practical implications for traders:**
- **Frontend markup drag**: On Hyperliquid, the official web app charges `0 bps` frontend fee, whereas third-party terminals using [Hyperliquid Builder Codes](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes) attach between `0.008%` (`0.8 bps`) and `0.100%` (`10 bps`) on top of protocol tiers via `ApproveBuilderFee`.
- **Shared liquidity & bridge risk**: Splitting collateral across multiple frontends backed by the same Layer 1 venue does not diversify matching-engine, validator, or bridge risk.

---

## Layer 1 — Primary Liquidity Venues (Exact Fees & 30d Volume)

Machine-readable dataset: [`data/venues.json`](./data/venues.json) · **30d Volume Source**: [DefiLlama Perps](https://defillama.com/perps) (rolling 30d snapshot as of `2026-12-09`) · **Fees**: Base Tier 0 / Tier 1 schedule from official protocol documentation (excluding optional third-party builder markups).

| Venue | Type | Settlement | Base Maker Fee | Base Taker Fee | 30d Trading Vol | Funding | Fee & Model Notes | Docs |
|---|---|---|---|---|---|---|---|---|
| **[Hyperliquid](https://app.hyperliquid.xyz)** | App-Chain CLOB | Hyperliquid L1 (Arbitrum USDC) | `0.0150%` | `0.0450%` | **`$345.24B`** | 1h | Tier 0 (`$0` gas); HIP-3 Growth Mode `~0.0045%–0.0090%` taker | [Docs](https://hyperliquid.gitbook.io/hyperliquid-docs) |
| **[Lighter](https://app.lighter.xyz)** | ZK-Rollup CLOB | Ethereum ZK-Rollup (USDC) | `0.0000%` | `0.0000%` | **`$88.95B`** | 1h | Standard (`300ms` taker delay; `0.0100%` TWAP/RFQ); Premium `0.0040%` / `0.0280%` | [Docs](https://docs.lighter.xyz) |
| **[Variational (Omni)](https://omni.variational.io)** | RFQ Liquidity | Arbitrum One (USDC) | `0.0000%` | `0.0000%` | **`$67.44B`** | Periodic | `0%` explicit fee (execution spread quoted inside bilateral OLP RFQ) | [Docs](https://docs.variational.io) |
| **[Aster](https://www.asterdex.com)** | Multi-Chain CLOB | BNB / ETH / ARB / SOL | `0.0000%` | `0.0400%` | **`$63.29B`** | 8h | Pro Mode majors (Group B alts `0%` / `0.1000%`; RWA `0%` / `0.0125%`) | [Docs](https://docs.asterdex.com) |
| **[edgeX](https://pro.edgex.exchange)** | ZK-Rollup CLOB | Ethereum L2 ZK (StarkEx / EDGE) | `0.0120%` | `0.0380%` | **`$25.11B`** | 4h / 8h | Base non-VIP (`0.0120%–0.0150%` maker / `0.0380%` taker; VIP tiers) | [Docs](https://edgex-1.gitbook.io/edgex-documentation) |
| **[GRVT](https://grvt.io)** | ZK Validium CLOB | ZKsync Validium (Ethereum L2) | `-0.0001%` | `0.0450%` | **`$15.26B`** | 8h | Level 1 base includes `0.01 bp` maker rebate (up to `-0.0030%` / `0.0240%`) | [Docs](https://help.grvt.io) |
| **[GMX v2](https://app.gmx.io)** | Oracle / Pool | Arbitrum / Avalanche / Solana | `0.0400%` | `0.0600%` | **`$13.43B`** | Continuous | `0.0400%` balance-improving / `0.0600%` worsening open & close + borrow & impact | [Docs](https://docs.gmx.io) |
| **[ApeX Protocol (Omni)](https://omni.apex.exchange)** | Modular ZK CLOB | Arbitrum / BNB / ETH / Mantle | `0.0200%` | `0.0500%` | **`$12.02B`** | 1h / 8h | Omni base CLOB (`$0` execution gas; VIP tiers down to `0%` maker) | [Docs](https://apex-pro.gitbook.io) |
| **[Jupiter Perps](https://jup.ag/perps)** | Oracle / Pool | Solana (JLP Pool) | `0.0600%` | `0.0600%` | **`$11.91B`** | 1h borrow | `0.0600%` flat base open/close + dynamic price impact & hourly JLP borrow | [Docs](https://station.jup.ag/guides/perpetual-exchange/overview) |
| **[Extended](https://extended.exchange)** | ZK-Rollup CLOB | Starknet (USDC) | `0.0000%` | `0.0350%` | **`$4.05B`** | 1h | Tier 1 crypto (`0.0150%` taker on RWA perps; maker rebates at high share) | [Docs](https://docs.extended.exchange) |
| **[Vest Exchange](https://trade.vestmarkets.com)** | ZK Risk Engine | Arbitrum / Vest Rollup | `0.0000%` | `0.0100%` | **`$2.66B`** | 1h | `0%` maker / `0.0100%` taker (`0.0025%` select US equity indices) | [Docs](https://docs.vestmarkets.com) |
| **[Orderly Network](https://orderly.network)** | Headless Shared CLOB | Orderly Chain (EVM + Solana) | `0.0000%` | `0.0300%` | **`$1.23B`** | 8h | Headless protocol base; brokers set retail fee tiers (`0%–0.02%` / `0.03%–0.06%`) | [Docs](https://orderly.network/docs) |
| **[dYdX v4](https://dydx.trade)** | App-Chain CLOB | dYdX Chain (Cosmos USDC) | `0.0100%` | `0.0500%` | **`$1.01B`** | 1h | Tier 1 base (higher volume tiers unlock maker rebates up to `-0.0110%`) | [Docs](https://docs.dydx.exchange) |
| **[Paradex](https://app.paradex.trade)** | ZK-Rollup CLOB | Starknet Appchain (USDC) | `0.0000%` | `0.0000%` | **`$147.3M`** | Continuous | `0%` / `0%` Retail Interactive; Pro API `-0.0050%–0.0030%` / `0.0200%–0.0300%` | [Docs](https://docs.paradex.trade) |
| **[Ostium](https://app.ostium.io)** | Oracle / RWA Engine | Arbitrum One (USDC) | `0.0300%` | `0.0600%` | **`$137.5M`** | Rollover | `0.0300%–0.1000%` opening fee (`$0` close) + `$0.10` oracle fee + rollover | [Docs](https://ostium-labs.gitbook.io/ostium-docs) |
| **[Drift Protocol](https://app.drift.trade)** | Hybrid CLOB + Pool | Solana | `-0.0020%` | `0.0350%` | **`$11.6M`** | 1h | Tier 1 `-0.0020%` maker rebate / `0.0350%–0.1000%` taker by market tier | [Docs](https://docs.drift.trade) |

---

## Trading Terminal Ranking by Profitable Users %

Machine-readable dataset: [`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json) · **Data Source**: [CoinMarketMan HyperTracker Builders](https://app.coinmarketman.com/hypertracker/builders) (30-day on-chain snapshot as of `2026-12-09`) · **Sample Filter**: `>= 150` active 30-day traders (excludes tiny private/single-whale builders to prevent small-sample noise).

**Key analytical takeaways from the on-chain data:**
- **Pro scalping, pair-trading & smart-money copy workstations outperform mass retail apps**: `MetaScalp` (`50%`), `Moonbot` (`44%`), `Hyperdash` (`37%`), `Entropy.io` (`30%`), `Pear Protocol` (`28%`), `Axiom` (`25%`), and `Insilico Terminal` (`23%`) cluster between **`23%–50%` profitable users**, typically paired with lower builder markups (`0.008%–0.060%`).
- **Consumer mobile frontends & embedded wallets cluster at `9%–22%`**: High-volume retail terminals (`fomo` `22%`, `Phantom` `22%`, `Trust Wallet` `22%`, `MetaMask` `22%`, `Rabby` `21%`, `Liquid` `20%`, `Invo` `18%`, `Coinbase Wallet` `17%`, `Dreamcash` `10%`, `Based` `9%`) combine higher retail leverage turnover with builder fees reaching up to `0.100%` (`10 bps`) per side.

| Rank | Terminal / Wallet | Profitable Users (30d) | 30d Volume | 30d Active Users | Builder Fee | Tags | HyperTracker Profile |
|---:|---|---:|---:|---:|---:|---|---|
| **1** | **MetaScalp** | **`50%`** | `$365.87M` | `882` | `0.020%` | `Pro Terminal` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xa9ab442f9dfe752dc74b666c41e7a0498baf8687) |
| **2** | **Moonbot** | **`44%`** | `$509.58M` | `177` | `0.015%` | `Pro Terminal`, `Agent Trading` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xb84c7fb41ee7d8781e2b0d59eed2accd2ae99533) |
| **3** | **Hyperdash** | **`37%`** | `$3.62B` | `1,334` | `0.050%` | `Copy Trading`, `Pro Terminal` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xe966a12bf7b93838096e4519a684519ab22df618) |
| **4** | **Entropy.io** | **`30%`** | `$370.73M` | `5,556` | `0.008%` | `Pro Terminal` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xcd254d2a328f7f67c7c6fef930a4757516f7b601) |
| **5** | **Pear Protocol** | **`28%`** | `$53.27M` | `261` | `0.060%` | `Pro Terminal` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x3dca96c1facc33d41c71488662817c70a626ac9d) |
| **6** | **Axiom** | **`25%`** | `$731.99M` | `2,356` | `0.024%` | `Pro Terminal`, `Aggregator` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x1cc34f6af34653c515b47a83e1de70ba9b0cda1f) |
| **7** | **Tria** | **`25%`** | `$77.12M` | `385` | `0.050%` | `Mobile`, `Wallet Perps` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x9f83fe01f4a62d44e8ca471e2eeb42b5c05531d9) |
| **8** | **Insilico Terminal** | **`23%`** | `$2.51B` | `623` | `0.010%` | `Pro Terminal` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x2868fc0d9786a740b491577a43502259efa78a39) |
| **9** | **NEAR.com** | **`23%`** | `$160.91M` | `508` | `0.070%` | `Wallet Perps` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xf85a61857c0682b9b59d562310df106b4f785688) |
| **10** | **fomo** | **`22%`** | `$8.98B` | `30,945` | `0.050%` | `Mobile`, `Copy Trading` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x2a2b6b093a9813fbd8cddae800c3d17d46460d17) |
| **11** | **Phantom** | **`22%`** | `$3.66B` | `44,155` | `0.050%` | `Wallet Perps`, `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xb84168cf3be63c6b8dad05ff5d755e97432ff80b) |
| **12** | **Trust Wallet** | **`22%`** | `$3.36B` | `15,266` | `0.100%` | `Wallet Perps`, `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x5af1b5f44207784dcb850bbb4143c5dcd1885f71) |
| **13** | **MetaMask** | **`22%`** | `$1.74B` | `12,977` | `0.100%` | `Wallet Perps`, `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xe95a5e31904e005066614247d309e00d8ad753aa) |
| **14** | **Rabby Wallet** | **`21%`** | `$2.22B` | `6,413` | `0.040%` | `Wallet Perps` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xad9be64fd7a35d99a138b87cb212baefbcdcf045) |
| **15** | **OneKey** | **`21%`** | `$708.28M` | `912` | `0.080%` | `Wallet Perps`, `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x9b12e858da780a96876e3018780cf0d83359b0bb) |
| **16** | **Rainbow Wallet** | **`21%`** | `$105.01M` | `617` | `0.050%` | `Wallet Perps`, `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x60dc8e3dad2e4e0738e813b9cb09b9c00b5e0fc9) |
| **17** | **Liquid** | **`20%`** | `$1.54B` | `4,986` | `0.045%` | `Mobile`, `Aggregator` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x6d4e7f472e6a491b98cbeed327417e310ae8ce48) |
| **18** | **Bitget Wallet** | **`20%`** | `$587.56M` | `2,037` | `0.100%` | `Wallet Perps`, `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xdf39721d2c4fc0fedc92c68e3879ba594bb64750) |
| **19** | **Blockchain.com** | **`20%`** | `$243.58M` | `548` | `0.000%` | `Wallet Perps`, `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xdbc27ea7aa99274026404b2fa21114815d9997a6) |
| **20** | **Dexly** | **`20%`** | `$91.95M` | `182` | `0.050%` | `Pro Terminal` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x22047776933bc123d0602ed17aaf0d2f5647df0c) |
| **21** | **Legend** | **`19%`** | `$152.50M` | `3,487` | `0.050%` | `Mobile`, `Copy Trading` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x4e65de9ca0abe3d36f7e3d7a7ce9f0dbe406a412) |
| **22** | **Invo** | **`18%`** | `$1.32B` | `31,519` | `0.035%` | `Mobile`, `Copy Trading` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x557edb253b1d7ed5f15b248a5a3fd919fa5d3c81) |
| **23** | **Coinbase Wallet** | **`17%`** | `$572.37M` | `3,131` | `0.085%` | `Wallet Perps`, `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x5aafc1f252d544f744d17a4e734afd6efc47ede4) |
| **24** | **Mass** | **`11%`** | `$65.67M` | `266` | `0.055%` | `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0xf944069b489f1ebff4c3c6a6014d58cbef7c7009) |
| **25** | **Dreamcash** | **`10%`** | `$43.52M` | `1,032` | `0.045%` | `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x4950994884602d1b6c6d96e4fe30f58205c39395) |
| **26** | **Based (BasedApp)** | **`9%`** | `$150.45M` | `1,993` | `0.025%` | `Mobile` | [Profile](https://app.coinmarketman.com/hypertracker/builder/0x1924b8561eef20e70ede628a296175d358be80e5) |

---

## Layer 2 — Trading Terminals, Aggregators & AI Agent Interfaces (34 Terminals)

Machine-readable dataset: [`data/terminals.json`](./data/terminals.json) · Filter interactively on the [Web Directory](https://m1hawk.github.io/awesome-perp-dex/#terminals) or via CLI (`node tools/compare-venues.mjs --layer 2 --tag "Agent Trading"`).

**Tag Taxonomy**: `Mobile` · `Copy Trading` · `Aggregator` · `Agent Trading` · `Pro Terminal` · `Wallet Perps` · `Telegram / Social` · `Broker Frontend`

| Terminal / App | Tags | Underlying Liquidity | Core Focus |
|---|---|---|---|
| **[fomo](https://fomo.family)** | `Mobile`, `Copy Trading` | Hyperliquid | Mobile-first consumer perp UX, social feed & trader discovery |
| **[Liquid](https://www.liquid.trade)** | `Mobile`, `Aggregator` | Hyperliquid | Self-custodial mobile & desktop app for crypto, HIP-3 stocks & commodities |
| **[Based (BasedApp)](https://basedapp.io)** | `Mobile` | Hyperliquid | Retail mobile trading app integrated with Visa spend card & off-ramp |
| **[Invo](https://invoapp.com)** | `Mobile`, `Copy Trading` | Hyperliquid | High-user-count mobile social & copy-trading interface on HyperCore |
| **[Dexari](https://dexari.com)** | `Mobile` | Hyperliquid | Native self-custodial iOS/Android perp & spot trading interface |
| **[Legend](https://legend.xyz)** | `Mobile`, `Copy Trading` | Hyperliquid | Social mobile trading app ("Trading with Friends") |
| **[Stack (Lootbase)](https://lootbase.com)** | `Mobile`, `Copy Trading` | Hyperliquid | Mobile leveraged perps, memecoins & copy-trading app |
| **[Mass](https://mass.money)** | `Mobile` | Hyperliquid | Mobile app for on-chain crypto & equity perpetuals |
| **[Dreamcash](https://dreamcash.xyz)** | `Mobile` | Hyperliquid | Consumer mobile perp trading frontend |
| **[Okto](https://okto.tech)** | `Mobile`, `Wallet Perps` | Hyperliquid | Chain-abstracted mobile DeFi wallet with native Hyperliquid futures |
| **[Tria](https://app.tria.so)** | `Mobile`, `Wallet Perps` | Hyperliquid | Chain-abstracted neofinance wallet, card & perp trading terminal |
| **[TabTrader](https://tabtrader.com)** | `Mobile`, `Pro Terminal` | Hyperliquid, dYdX, CEXs | Multi-exchange mobile & web charting terminal with unified alerts |
| **[Insilico Terminal](https://insilicoterminal.com)** | `Pro Terminal` | Hyperliquid, CEXs/DEXs | Low-latency execution workstation with hotkeys, chase, scaled & TWAP orders |
| **[MetaScalp](https://metascalp.io)** | `Pro Terminal` | Hyperliquid, Multiple CEXs | DOM order-book scalping desktop terminal with visual cluster tape |
| **[Moonbot](https://moonbot.pro)** | `Pro Terminal`, `Agent Trading` | Hyperliquid, Multiple CEXs | Algorithmic tick-chart desktop terminal & automated bot execution |
| **[Axiom](https://axiom.trade)** | `Pro Terminal`, `Aggregator` | Hyperliquid, Solana Spot | Fast web execution terminal combining Solana spot discovery & Hyperliquid perps |
| **[Entropy.io](https://entropy.io)** | `Pro Terminal` | Hyperliquid | Ultra-low-markup quantitative perp trading interface (`0.008%` builder fee) |
| **[Pear Protocol](https://pear.garden)** | `Pro Terminal` | Hyperliquid, GMX, SYMMIO | Simultaneous long/short pair-trading & narrative basket execution terminal |
| **[Tealstreet](https://tealstreet.io)** | `Pro Terminal` | Hyperliquid, dYdX, CEXs | Customizable hotkey & multi-account futures execution workstation |
| **[Bullpen](https://bullpen.fi)** | `Pro Terminal`, `Mobile` | Hyperliquid, On-Chain Spot | Unified on-chain spot & Hyperliquid perpetual trading terminal |
| **[Dexly](https://dexly.trade)** | `Pro Terminal` | Hyperliquid | Streamlined web execution frontend on HyperCore |
| **[Hyperdash](https://hyperdash.com)** | `Copy Trading`, `Pro Terminal` | Hyperliquid | Cohort PnL analytics, smart-money tracking & direct copy-trading terminal |
| **[Copin.io](https://app.copin.io)** | `Copy Trading`, `Aggregator` | Hyperliquid, GMX, dYdX, Kwenta | Cross-DEX on-chain trader profiler and automated perpetual copy-trading engine |
| **[PVP.trade](https://pvp.trade)** | `Telegram / Social`, `Copy Trading` | Hyperliquid | Telegram group-chat perpetual trading bot, counter-trading & PnL leaderboards |
| **[VOOI](https://vooi.io)** | `Aggregator` | Hyperliquid, Orderly, Ostium, GMX, KiloEx | Chain-abstracted perpetual DEX aggregator with unified balance routing |
| **[MUX Protocol](https://app.mux.network)** | `Aggregator` | MUX Pool, GMX, Gains Network | Multi-chain leveraged trading aggregator dynamically routing for lowest impact |
| **[LogX](https://app.logx.trade)** | `Aggregator`, `Broker Frontend` | Orderly Network, Cross-Chain | Omnichain perpetual router and consumer derivatives frontend |
| **[WOOFi Pro](https://pro.woo.org)** | `Broker Frontend`, `Mobile` | Orderly Network | Flagship CEX-grade order-book broker powered by Orderly omnichain CLOB |
| **[Raydium Perps](https://perp.raydium.io)** | `Broker Frontend` | Orderly Network | Solana-native perpetual futures frontend settled via Orderly shared order book |
| **[HeyAnon](https://heyanon.ai)** | `Agent Trading` | Hyperliquid, GMX, Multi-Chain | Conversational AI & MCP execution layer translating natural language into guarded perp orders |
| **[Almanak](https://almanak.co)** | `Agent Trading` | Hyperliquid, EVM DeFi | Intent-based autonomous financial agent framework supporting non-custodial HyperCore strategies |
| **[Cod3x](https://cod3x.org)** | `Agent Trading`, `Pro Terminal` | Hyperliquid, Multi-Chain Perps | Event-driven agentic trading terminal for building and deploying automated quant strategies |
| **[Giza](https://gizatech.xyz)** | `Agent Trading` | Hyperliquid, EVM DeFi | Verifiable autonomous DeFi agents executing strategies via non-custodial session keys |
| **[Phantom / Rabby / MetaMask / Trust Perps](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)** | `Wallet Perps`, `Mobile` | Hyperliquid | Native in-wallet perp tabs (Rabby `0.04%`, Phantom `0.05%`, OneKey `0.08%`, Coinbase `0.085%`, MetaMask & Trust `0.10%`) |

> Use [`tools/check-builder-fee.mjs`](./tools/check-builder-fee.mjs) to inspect a wallet's live effective fee rate (`userFees`) and check its approved `maxBuilderFee` cap for any builder address.

---

## 24/7 On-Chain Stocks, Commodities & Pre-IPO Perps (RWA)

On-chain perpetuals now cover US equities, indices, commodities, FX, and pre-IPO valuations 24/7:

- **Hyperliquid HIP-3 Builder-Deployed Perps** — Permissionless perp deployers on HyperCore including **`xyz` (XYZ)** (150+ USDC-settled stocks, indices, commodities & FX such as `xyz:NVDA`, `xyz:MU`, `xyz:SP500`, `xyz:GOLD`), **`flx` (Felix Exchange)** (equities & commodities), and **`vntl` (Ventuals)** (pre-IPO markets such as `vntl:SPACEX`, `vntl:OPENAI`, `vntl:ANTHROPIC`). Run `npm run stocks` to scan all live deployers and contracts.
- **[Ostium](https://app.ostium.io)** — Arbitrum perpetuals focused on FX, commodities, indices, and US stocks with TradFi market-hour rules.
- **[Vest Exchange](https://trade.vestmarkets.com)** — 24/7 equity and crypto perpetuals settled via ZK risk proofs (`0%` maker / `0.01%` taker).
- **[Aster](https://www.asterdex.com)** & **[Extended](https://extended.exchange)** — Low-fee RWA perpetual tiers (`0.0125%` and `0.0150%` taker respectively).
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

# 5. Print Layer 1 (exact fees + 30d vol), Layer 2 (34 tagged terminals), or filter by tag
npm run venues
node tools/compare-venues.mjs --layer 2 --tag "Agent Trading"

# 6. Print Trading Terminal Ranking by 30d Profitable Users %
npm run ranking
```

---

## Third-Party Analytics, Explorers & Research Dashboards

### Cross-Venue Derivatives, Volume & Builder Analytics
- **[CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders)** — Real-time Hyperliquid Builder Code revenue, 30d volume, active user counts, and per-terminal Profitable Users % cohorts.
- **[DefiLlama Perps](https://defillama.com/perps)** — Real-time 24h/7d/30d trading volume, open interest, and protocol/builder fee revenue across 200+ perpetual DEXs.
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

Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) before opening a PR. Every venue or frontend addition must specify whether it operates **Layer 1 primary liquidity** or **Layer 2 trading terminal/routing**, include exact base fee or tag metadata, and use clean non-affiliate URLs.

## License

[MIT](./LICENSE) — Data and scripts are provided for informational and research purposes only and do not constitute financial advice.
