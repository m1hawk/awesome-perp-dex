<div align="center">

[English](./README.md) · **简体中文** · [한국어](./README.ko.md)

网页版目录：[English](https://m1hawk.github.io/awesome-perp-dex/) · **[简体中文](https://m1hawk.github.io/awesome-perp-dex/zh/)** · [한국어](https://m1hawk.github.io/awesome-perp-dex/ko/)

</div>

# Awesome Perp DEX [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

开源去中心化永续合约交易所（Perp DEX）精选目录与**零 API Key 实时行情 CLI 工具包**。

市面上多数导航站将独立撮合底层与套壳交易前端混为一谈。本仓库严格区分 **Layer 1 原生流动性底层协议** 与 **Layer 2 套壳交易终端 / 聚合器 / AI Agent 交易界面**，补齐了全部底层协议的**精确基础挂单/吃单费率与近 30 天交易量对比**，并基于链上数据整理了**交易终端盈利用户比例排行榜**。

- **网页版交互目录（支持标签筛选）**：[m1hawk.github.io/awesome-perp-dex/zh/](https://m1hawk.github.io/awesome-perp-dex/zh/)
- **结构化 JSON 数据集**：[`data/venues.json`](./data/venues.json) · [`data/terminals.json`](./data/terminals.json) · [`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json)
- **收录原则**：中立、一手文档与链上快照核验、**严禁任何返佣邀请码或推广链接**（详见 [`CONTRIBUTING.md`](./CONTRIBUTING.md)）。

---

## 目录

- [为什么要分两层？原生流动性底层 vs 套壳交易终端](#为什么要分两层原生流动性底层-vs-套壳交易终端)
- [Layer 1 — 原生流动性底层协议（精确费率与近 30 天交易量）](#layer-1--原生流动性底层协议精确费率与近-30-天交易量)
- [交易终端排行榜（按近 30 天盈利用户比例排序）](#交易终端排行榜按近-30-天盈利用户比例排序)
- [Layer 2 — 交易终端、聚合器与 AI Agent 交易界面（34 个）](#layer-2--交易终端聚合器与-ai-agent-交易界面34-个)
- [7×24 小时链上美股、大宗商品与 Pre-IPO 永续合约（RWA）](#724-小时链上美股大宗商品与-pre-ipo-永续合约rwa)
- [开源零 Key 市场数据 CLI 工具包（`tools/`）](#开源零-key-市场数据-cli-工具包tools)
- [第三方数据分析看板与区块浏览器](#第三方数据分析看板与区块浏览器)
- [官方 SDK 与公开行情 API](#官方-sdk-与公开行情-api)
- [官方文档、费率核验与执行成本参考](#官方文档费率核验与执行成本参考)
- [参与贡献](#参与贡献)

---

## 为什么要分两层？原生流动性底层 vs 套壳交易终端

当代链上永续合约生态天然分为两个截然不同的层级：

1. **Layer 1 — 原生流动性底层协议与无头撮合引擎**：自行运行撮合引擎、流动性池、风控清算引擎或共享订单簿的协议（如 Hyperliquid、Lighter、Variational、Aster、edgeX、GRVT、GMX v2、Orderly Network）。
2. **Layer 2 — 交易终端、Builder 前端、聚合器与 AI Agent 界面**：将订单路由至底层流动性撮合的移动端 App、专业桌面终端、跟单工具、跨 DEX 聚合器、自动化 AI Agent 框架与钱包内置永续功能（如 `fomo`、`MetaScalp`、`Moonbot`、`Hyperdash`、`Insilico`、`Liquid`、`VOOI`、`HeyAnon`）。

**对交易者的两项实际影响：**
- **前端额外加价损耗**：Hyperliquid 官方网页端前端加价为 `0 bps`，而基于 [Hyperliquid Builder Codes](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes) 的第三方终端需链上签署 `ApproveBuilderFee`，通常会在协议基础费率之上额外加收 `0.008%`（`0.8 bps`）至 `0.100%`（`10 bps`）单边前端费。
- **共享流动性与跨链桥风险**：把保证金分散在多个接入同一底层协议的前端里，并不能分散底层撮合、验证节点或跨链桥风险。

---

## Layer 1 — 原生流动性底层协议（精确费率与近 30 天交易量）

结构化数据：[`data/venues.json`](./data/venues.json) · **近 30 天交易量来源**：[DefiLlama Perps](https://defillama.com/perps)（`2026-12-09` 滚动 30 天快照，按交易量从高到低排序）· **费率口径**：各协议官方文档基础档位（Tier 0 / Tier 1，不含第三方前端额外加价）。

| 协议 | 架构类型 | 结算网络 | 挂单费率 (Maker) | 吃单费率 (Taker) | 近 30 天交易量 | 资金费率周期 | 费率与机制说明 | 官方文档 |
|---|---|---|---|---|---|---|---|---|
| **[Hyperliquid](https://app.hyperliquid.xyz)** | 应用链 CLOB | Hyperliquid L1 (Arbitrum USDC) | `0.0150%` | `0.0450%` | **`$345.24B`** | 1h | Tier 0 基础档（`$0` 下单 Gas）；HIP-3 Growth Mode 吃单约 `0.0045%–0.0090%` | [文档](https://hyperliquid.gitbook.io/hyperliquid-docs) |
| **[Lighter](https://app.lighter.xyz)** | ZK-Rollup CLOB | Ethereum ZK-Rollup (USDC) | `0.0000%` | `0.0000%` | **`$88.95B`** | 1h | Standard 账户（吃单 `300ms` 延迟，TWAP/RFQ `0.0100%`）；Premium `0.0040%` / `0.0280%` | [文档](https://docs.lighter.xyz) |
| **[Variational (Omni)](https://omni.variational.io)** | RFQ 双边报价 | Arbitrum One (USDC) | `0.0000%` | `0.0000%` | **`$67.44B`** | 按标的周期 | `0%` 显性手续费（成本内嵌于 OLP 双边 RFQ 买卖点差中） | [文档](https://docs.variational.io) |
| **[Aster](https://www.asterdex.com)** | 多链 CLOB | BNB / ETH / ARB / SOL | `0.0000%` | `0.0400%` | **`$63.29B`** | 8h | Pro 模式主流币（B 组山寨 `0%` / `0.1000%`；RWA 合约 `0%` / `0.0125%`） | [文档](https://docs.asterdex.com) |
| **[edgeX](https://pro.edgex.exchange)** | ZK-Rollup CLOB | Ethereum L2 ZK (StarkEx / EDGE) | `0.0120%` | `0.0380%` | **`$25.11B`** | 4h / 8h | 非 VIP 基础费率（挂单 `0.0120%–0.0150%` / 吃单 `0.0380%`；支持 VIP 阶梯） | [文档](https://edgex-1.gitbook.io/edgex-documentation) |
| **[GRVT](https://grvt.io)** | ZK Validium CLOB | ZKsync Validium (Ethereum L2) | `-0.0001%` | `0.0450%` | **`$15.26B`** | 8h | Level 1 自带 `0.01 bp` 挂单返佣（高阶梯最高 `-0.0030%` / `0.0240%`） | [文档](https://help.grvt.io) |
| **[GMX v2](https://app.gmx.io)** | 预言机 / 资金池 | Arbitrum / Avalanche / Solana | `0.0400%` | `0.0600%` | **`$13.43B`** | 连续计息 | 改善多空平衡开平仓 `0.0400%` / 加剧失衡 `0.0600%` + 动态借币费与价格冲击 | [文档](https://docs.gmx.io) |
| **[ApeX Protocol (Omni)](https://omni.apex.exchange)** | 模块化 ZK CLOB | Arbitrum / BNB / ETH / Mantle | `0.0200%` | `0.0500%` | **`$12.02B`** | 1h / 8h | Omni 订单簿基础档（`$0` 执行 Gas；VIP 挂单可降至 `0%`） | [文档](https://apex-pro.gitbook.io) |
| **[Jupiter Perps](https://jup.ag/perps)** | 预言机 / 资金池 | Solana (JLP 流动性池) | `0.0600%` | `0.0600%` | **`$11.91B`** | 按小时借币 | 固定基础开平仓费 `0.0600%` + 动态价格冲击 + 按小时 JLP 利用率借币费 | [文档](https://station.jup.ag/guides/perpetual-exchange/overview) |
| **[Extended](https://extended.exchange)** | ZK-Rollup CLOB | Starknet (USDC) | `0.0000%` | `0.0350%` | **`$4.05B`** | 1h | Tier 1 加密合约（RWA 吃单 `0.0150%`；高挂单占比享返佣） | [文档](https://docs.extended.exchange) |
| **[Vest Exchange](https://trade.vestmarkets.com)** | ZK 风控引擎 | Arbitrum / Vest Rollup | `0.0000%` | `0.0100%` | **`$2.66B`** | 1h | `0%` 挂单 / `0.0100%` 标准吃单（部分美股指数合约 `0.0025%`） | [文档](https://docs.vestmarkets.com) |
| **[Orderly Network](https://orderly.network)** | 无头共享 CLOB | Orderly Chain (EVM + Solana) | `0.0000%` | `0.0300%` | **`$1.23B`** | 8h | 协议基础层费率；由各合作券商前端自定义零售费率（常见 `0%–0.02%` / `0.03%–0.06%`） | [文档](https://orderly.network/docs) |
| **[dYdX v4](https://dydx.trade)** | 应用链 CLOB | dYdX Chain (Cosmos USDC) | `0.0100%` | `0.0500%` | **`$1.01B`** | 1h | Tier 1 基础费率（高交易量阶梯最高解锁 `-0.0110%` 挂单返佣） | [文档](https://docs.dydx.exchange) |
| **[Paradex](https://app.paradex.trade)** | ZK-Rollup CLOB | Starknet Appchain (USDC) | `0.0000%` | `0.0000%` | **`$147.3M`** | 连续 / 8h | 零售交互档 `0%` / `0%`；Pro API 档 `-0.0050%–0.0030%` / `0.0200%–0.0300%` | [文档](https://docs.paradex.trade) |
| **[Ostium](https://app.ostium.io)** | 预言机 / RWA 引擎 | Arbitrum One (USDC) | `0.0300%` | `0.0600%` | **`$137.5M`** | 连续展期费 | 按资产类别收取 `0.0300%–0.1000%` 开仓费（平仓 `$0`）+ `$0.10` 预言机费 | [文档](https://ostium-labs.gitbook.io/ostium-docs) |
| **[Drift Protocol](https://app.drift.trade)** | 混合 CLOB + 池 | Solana | `-0.0020%` | `0.0350%` | **`$11.6M`** | 1h | Tier 1 含 `-0.0020%` 挂单返佣 / 按市场档位收取 `0.0350%–0.1000%` 吃单费 | [文档](https://docs.drift.trade) |

---

## 交易终端排行榜（按近 30 天盈利用户比例排序）

结构化数据：[`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json) · **数据来源**：[CoinMarketMan HyperTracker Builders](https://app.coinmarketman.com/hypertracker/builders)（`2026-12-09` 近 30 天链上快照）· **样本门槛**：近 30 天活跃交易地址 `>= 150` 个（过滤极小样本私募/单鲸鱼前端，避免统计失真）。

**链上数据核心观察：**
- **专业剥头皮、配对交易与聪明钱跟单终端的盈利用户占比显著领先**：`MetaScalp`（`50%`）、`Moonbot`（`44%`）、`Hyperdash`（`37%`）、`Entropy.io`（`30%`）、`Pear Protocol`（`28%`）、`Axiom`（`25%`）与 `Insilico Terminal`（`23%`）集中在 **`23%–50%`** 区间，且多数前端加价较低（`0.008%–0.060%`）。
- **消费级移动端 App 与钱包内置永续集中在 `9%–22%`**：高流量散户入口（如 `fomo` `22%`、`Phantom` `22%`、`Trust Wallet` `22%`、`MetaMask` `22%`、`Rabby` `21%`、`Liquid` `20%`、`Invo` `18%`、`Coinbase Wallet` `17%`、`Dreamcash` `10%`、`Based` `9%`）面临更高的高频杠杆换手率，同时部分钱包前端加价高达单边 `0.100%`（`10 bps`），直接压缩净收益。

| 排名 | 交易终端 / 钱包 | 盈利用户比例 (30d) | 近 30 天交易量 | 30 天活跃用户 | Builder 加价 | 标签 | 链上详情 |
|---:|---|---:|---:|---:|---:|---|---|
| **1** | **MetaScalp** | **`50%`** | `$365.87M` | `882` | `0.020%` | `Pro Terminal` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xa9ab442f9dfe752dc74b666c41e7a0498baf8687) |
| **2** | **Moonbot** | **`44%`** | `$509.58M` | `177` | `0.015%` | `Pro Terminal`, `Agent Trading` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xb84c7fb41ee7d8781e2b0d59eed2accd2ae99533) |
| **3** | **Hyperdash** | **`37%`** | `$3.62B` | `1,334` | `0.050%` | `Copy Trading`, `Pro Terminal` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xe966a12bf7b93838096e4519a684519ab22df618) |
| **4** | **Entropy.io** | **`30%`** | `$370.73M` | `5,556` | `0.008%` | `Pro Terminal` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xcd254d2a328f7f67c7c6fef930a4757516f7b601) |
| **5** | **Pear Protocol** | **`28%`** | `$53.27M` | `261` | `0.060%` | `Pro Terminal` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x3dca96c1facc33d41c71488662817c70a626ac9d) |
| **6** | **Axiom** | **`25%`** | `$731.99M` | `2,356` | `0.024%` | `Pro Terminal`, `Aggregator` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x1cc34f6af34653c515b47a83e1de70ba9b0cda1f) |
| **7** | **Tria** | **`25%`** | `$77.12M` | `385` | `0.050%` | `Mobile`, `Wallet Perps` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x9f83fe01f4a62d44e8ca471e2eeb42b5c05531d9) |
| **8** | **Insilico Terminal** | **`23%`** | `$2.51B` | `623` | `0.010%` | `Pro Terminal` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x2868fc0d9786a740b491577a43502259efa78a39) |
| **9** | **NEAR.com** | **`23%`** | `$160.91M` | `508` | `0.070%` | `Wallet Perps` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xf85a61857c0682b9b59d562310df106b4f785688) |
| **10** | **fomo** | **`22%`** | `$8.98B` | `30,945` | `0.050%` | `Mobile`, `Copy Trading` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x2a2b6b093a9813fbd8cddae800c3d17d46460d17) |
| **11** | **Phantom** | **`22%`** | `$3.66B` | `44,155` | `0.050%` | `Wallet Perps`, `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xb84168cf3be63c6b8dad05ff5d755e97432ff80b) |
| **12** | **Trust Wallet** | **`22%`** | `$3.36B` | `15,266` | `0.100%` | `Wallet Perps`, `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x5af1b5f44207784dcb850bbb4143c5dcd1885f71) |
| **13** | **MetaMask** | **`22%`** | `$1.74B` | `12,977` | `0.100%` | `Wallet Perps`, `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xe95a5e31904e005066614247d309e00d8ad753aa) |
| **14** | **Rabby Wallet** | **`21%`** | `$2.22B` | `6,413` | `0.040%` | `Wallet Perps` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xad9be64fd7a35d99a138b87cb212baefbcdcf045) |
| **15** | **OneKey** | **`21%`** | `$708.28M` | `912` | `0.080%` | `Wallet Perps`, `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x9b12e858da780a96876e3018780cf0d83359b0bb) |
| **16** | **Rainbow Wallet** | **`21%`** | `$105.01M` | `617` | `0.050%` | `Wallet Perps`, `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x60dc8e3dad2e4e0738e813b9cb09b9c00b5e0fc9) |
| **17** | **Liquid** | **`20%`** | `$1.54B` | `4,986` | `0.045%` | `Mobile`, `Aggregator` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x6d4e7f472e6a491b98cbeed327417e310ae8ce48) |
| **18** | **Bitget Wallet** | **`20%`** | `$587.56M` | `2,037` | `0.100%` | `Wallet Perps`, `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xdf39721d2c4fc0fedc92c68e3879ba594bb64750) |
| **19** | **Blockchain.com** | **`20%`** | `$243.58M` | `548` | `0.000%` | `Wallet Perps`, `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xdbc27ea7aa99274026404b2fa21114815d9997a6) |
| **20** | **Dexly** | **`20%`** | `$91.95M` | `182` | `0.050%` | `Pro Terminal` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x22047776933bc123d0602ed17aaf0d2f5647df0c) |
| **21** | **Legend** | **`19%`** | `$152.50M` | `3,487` | `0.050%` | `Mobile`, `Copy Trading` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x4e65de9ca0abe3d36f7e3d7a7ce9f0dbe406a412) |
| **22** | **Invo** | **`18%`** | `$1.32B` | `31,519` | `0.035%` | `Mobile`, `Copy Trading` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x557edb253b1d7ed5f15b248a5a3fd919fa5d3c81) |
| **23** | **Coinbase Wallet** | **`17%`** | `$572.37M` | `3,131` | `0.085%` | `Wallet Perps`, `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x5aafc1f252d544f744d17a4e734afd6efc47ede4) |
| **24** | **Mass** | **`11%`** | `$65.67M` | `266` | `0.055%` | `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0xf944069b489f1ebff4c3c6a6014d58cbef7c7009) |
| **25** | **Dreamcash** | **`10%`** | `$43.52M` | `1,032` | `0.045%` | `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x4950994884602d1b6c6d96e4fe30f58205c39395) |
| **26** | **Based (BasedApp)** | **`9%`** | `$150.45M` | `1,993` | `0.025%` | `Mobile` | [查看](https://app.coinmarketman.com/hypertracker/builder/0x1924b8561eef20e70ede628a296175d358be80e5) |

---

## Layer 2 — 交易终端、聚合器与 AI Agent 交易界面（34 个）

结构化数据：[`data/terminals.json`](./data/terminals.json) · 可在[中文网页目录](https://m1hawk.github.io/awesome-perp-dex/zh/#terminals)按标签一键筛选，或使用命令行筛选：`node tools/compare-venues.mjs --layer 2 --tag "Agent Trading"`。

**标签分类体系**：`Mobile`（移动端）· `Copy Trading`（跟单交易）· `Aggregator`（聚合路由）· `Agent Trading`（AI 智能体交易）· `Pro Terminal`（专业工作台）· `Wallet Perps`（钱包内置永续）· `Telegram / Social`（电报/社交）· `Broker Frontend`（券商前端）

| 交易终端 / 应用 | 标签 | 底层流动性 | 核心定位 |
|---|---|---|---|
| **[fomo](https://fomo.family)** | `Mobile`, `Copy Trading` | Hyperliquid | 面向大众用户的移动端永续交易体验、社交动态与交易员发现 |
| **[Liquid](https://www.liquid.trade)** | `Mobile`, `Aggregator` | Hyperliquid | 支持加密、HIP-3 美股与大宗商品的自托管移动/桌面交易应用 |
| **[Based (BasedApp)](https://basedapp.io)** | `Mobile` | Hyperliquid | 结合 Visa 消费卡与法币出入金生态的移动端零售交易终端 |
| **[Invo](https://invoapp.com)** | `Mobile`, `Copy Trading` | Hyperliquid | 基于 HyperCore 的高活跃用户数移动社交与跟单交易应用 |
| **[Dexari](https://dexari.com)** | `Mobile` | Hyperliquid | 原生 iOS/Android 自托管永续与现货交易界面 |
| **[Legend](https://legend.xyz)** | `Mobile`, `Copy Trading` | Hyperliquid | 主打好友社交体验的移动端永续合约交易应用 |
| **[Stack (Lootbase)](https://lootbase.com)** | `Mobile`, `Copy Trading` | Hyperliquid | 面向移动端的杠杆永续、Meme 与跟单交易终端 |
| **[Mass](https://mass.money)** | `Mobile` | Hyperliquid | 支持链上加密与股票永续合约的移动交易应用 |
| **[Dreamcash](https://dreamcash.xyz)** | `Mobile` | Hyperliquid | 消费级移动端永续合约交易前端 |
| **[Okto](https://okto.tech)** | `Mobile`, `Wallet Perps` | Hyperliquid | 内置 Hyperliquid 永续交易的链抽象移动 DeFi 钱包 |
| **[Tria](https://app.tria.so)** | `Mobile`, `Wallet Perps` | Hyperliquid | 集成链抽象钱包、消费卡与永续交易的新金融移动终端 |
| **[TabTrader](https://tabtrader.com)** | `Mobile`, `Pro Terminal` | Hyperliquid, dYdX, 多家 CEX | 多交易所统一行情图表、预警与移动/网页执行终端 |
| **[Insilico Terminal](https://insilicoterminal.com)** | `Pro Terminal` | Hyperliquid, 多家 CEX/DEX | 专业低延迟交易工作台，支持快捷键、追单、分段挂单与 TWAP |
| **[MetaScalp](https://metascalp.io)** | `Pro Terminal` | Hyperliquid, 多家 CEX | 专注盘口 DOM 剥头皮与成交集群可视化分析的桌面终端 |
| **[Moonbot](https://moonbot.pro)** | `Pro Terminal`, `Agent Trading` | Hyperliquid, 多家 CEX | 支持 Tick 级图表与自动化策略机器人执行的算法交易终端 |
| **[Axiom](https://axiom.trade)** | `Pro Terminal`, `Aggregator` | Hyperliquid, Solana 现货 | 融合 Solana 现货扫链与 Hyperliquid 永续执行的高速网页终端 |
| **[Entropy.io](https://entropy.io)** | `Pro Terminal` | Hyperliquid | 超低前端加价（`0.008%`）的量化永续交易终端 |
| **[Pear Protocol](https://pear.garden)** | `Pro Terminal` | Hyperliquid, GMX, SYMMIO | 专注一键同步多空配对交易（Pair Trading）与赛道篮子交易的终端 |
| **[Tealstreet](https://tealstreet.io)** | `Pro Terminal` | Hyperliquid, dYdX, 多家 CEX | 可深度定制快捷键与多账户管理的衍生品专业交易界面 |
| **[Bullpen](https://bullpen.fi)** | `Pro Terminal`, `Mobile` | Hyperliquid, 链上现货 | 统一链上现货发现与 Hyperliquid 永续执行的混合终端 |
| **[Dexly](https://dexly.trade)** | `Pro Terminal` | Hyperliquid | 构建于 HyperCore 之上的轻量化网页交易前端 |
| **[Hyperdash](https://hyperdash.com)** | `Copy Trading`, `Pro Terminal` | Hyperliquid | 链上钱包 PnL 分层分析、聪明钱追踪与一键跟单交易终端 |
| **[Copin.io](https://app.copin.io)** | `Copy Trading`, `Aggregator` | Hyperliquid, GMX, dYdX, Kwenta | 跨 DEX 链上交易员画像分析与自动化永续合约跟单引擎 |
| **[PVP.trade](https://pvp.trade)** | `Telegram / Social`, `Copy Trading` | Hyperliquid | 电报群聊永续合约交易机器人，支持反买/跟单与群内盈亏榜 |
| **[VOOI](https://vooi.io)** | `Aggregator` | Hyperliquid, Orderly, Ostium, GMX, KiloEx | 链抽象跨 DEX 永续聚合器，单账户统一比价与路由 |
| **[MUX Protocol](https://app.mux.network)** | `Aggregator` | MUX 池, GMX, Gains Network | 多链杠杆交易聚合器，动态路由至最低价格冲击底层池 |
| **[LogX](https://app.logx.trade)** | `Aggregator`, `Broker Frontend` | Orderly Network, 跨链流动性 | 全链永续合约路由与消费级衍生品前端 |
| **[WOOFi Pro](https://pro.woo.org)** | `Broker Frontend`, `Mobile` | Orderly Network | 依托 Orderly 共享全链订单簿的 CEX 级旗舰券商前端 |
| **[Raydium Perps](https://perp.raydium.io)** | `Broker Frontend` | Orderly Network | 接入 Orderly 共享订单簿的 Solana 原生永续合约前端 |
| **[HeyAnon](https://heyanon.ai)** | `Agent Trading` | Hyperliquid, GMX, 多链 DeFi | 基于自然语言与 MCP 协议的 AI DeFi 代理执行层，带风控护栏下单 |
| **[Almanak](https://almanak.co)** | `Agent Trading` | Hyperliquid, EVM DeFi | 面向自主金融智能体的意图编排框架，支持非托管 HyperCore 策略执行 |
| **[Cod3x](https://cod3x.org)** | `Agent Trading`, `Pro Terminal` | Hyperliquid, 多链永续 | 事件驱动的 Agentic 交易终端，用于构建并部署自动化量化策略 |
| **[Giza](https://gizatech.xyz)** | `Agent Trading` | Hyperliquid, EVM DeFi | 基于 Session Key 非托管可验证执行的自主 DeFi 金融智能体框架 |
| **[Phantom / Rabby / MetaMask / Trust 钱包永续](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)** | `Wallet Perps`, `Mobile` | Hyperliquid | 主流钱包内置永续标签页（Rabby `0.04%`、Phantom `0.05%`、OneKey `0.08%`、Coinbase `0.085%`、MetaMask/Trust `0.10%`） |

> 可运行 [`tools/check-builder-fee.mjs`](./tools/check-builder-fee.mjs) 实时检查任意钱包的实际有效费率（`userFees`）及已授权给某 Builder 地址的 `maxBuilderFee` 上限。

---

## 7×24 小时链上美股、大宗商品与 Pre-IPO 永续合约（RWA）

链上永续合约现已覆盖 7×24 小时美股、股指、贵金属、外汇与未上市公司估值合约：

- **Hyperliquid HIP-3 许可部署永续合约** — 包括 **`xyz` (XYZ)**（150+ USDC 结算美股/股指/大宗商品/外汇，如 `xyz:NVDA`、`xyz:MU`、`xyz:SP500`、`xyz:GOLD`）、**`flx` (Felix Exchange)**（美股与商品）及 **`vntl` (Ventuals)**（Pre-IPO 合约如 `vntl:SPACEX`、`vntl:OPENAI`、`vntl:ANTHROPIC`）。运行 `npm run stocks` 即可扫描全部实时合约。
- **[Ostium](https://app.ostium.io)** — Arbitrum 上专注外汇、黄金、原油、股指与美股的 RWA 原生永续引擎。
- **[Vest Exchange](https://trade.vestmarkets.com)** — 基于 ZK 风控证明的 7×24 小时美股与加密永续（`0%` 挂单 / `0.01%` 吃单）。
- **[Aster](https://www.asterdex.com)** 与 **[Extended](https://extended.exchange)** — 提供低费率 RWA 永续专档（吃单分别为 `0.0125%` 与 `0.0150%`）。
- **[Lighter](https://app.lighter.xyz)** — 以太坊 ZK-Rollup 上的精选股票、指数与外汇永续合约。

参考规格文档：[HIP-3 美股永续合约与 Growth Mode 指南](https://perpstarter.com/markets/stocks) · [xyz:MU（美光）合约规格拆解](https://perpstarter.com/markets/mu)

---

## 开源零 Key 市场数据 CLI 工具包（`tools/`）

零第三方依赖——仅需 **Node.js `>=18`**，直接请求公开免费行情接口，无需任何 API Key：

```bash
git clone https://github.com/m1hawk/awesome-perp-dex.git
cd awesome-perp-dex

# 1. 实时扫描交易量、持仓量与极端年化资金费率
npm run markets

# 2. 实时计算 L2 深度 VWAP 滑点、Tier 0 手续费与 0 费率盈亏平衡点
node tools/check-slippage.mjs BTC 50000
node tools/check-slippage.mjs xyz:MU 10000

# 3. 扫描全部实时 HIP-3 链上美股、大宗商品与 Pre-IPO 合约（支持 --csv / --json）
node tools/scan-rwa-stocks.mjs --limit 25

# 4. 审计任意钱包在 Hyperliquid 的实际费率与已授权 Builder Fee 上限
node tools/check-builder-fee.mjs 0xYourWalletAddress 0xBuilderAddress

# 5. 输出 Layer 1 费率/30天交易量对比与 Layer 2 交易终端目录（支持 --tag 筛选）
npm run venues
node tools/compare-venues.mjs --layer 2 --tag "Agent Trading"

# 6. 输出按近 30 天盈利用户比例排序的交易终端排行榜
npm run ranking
```

---

## 第三方数据分析看板与区块浏览器

### 跨协议交易量、资金费率与 Builder 分析
- **[CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders)** — 实时追踪 Hyperliquid Builder Code 收入、30 天交易量、活跃用户与各终端盈利用户比例。
- **[DefiLlama Perps](https://defillama.com/perps)** — 覆盖 200+ 永续合约 DEX 的 24h/7d/30d 交易量、持仓量与协议/构建者收入。
- **[CoinGlass](https://www.coinglass.com/)** — 聚合合约持仓量、跨交易所资金费率热力图、清算分布与 CEX/DEX 对比。
- **[Coinalyze](https://coinalyze.net/)** — 聚合 OI、累计成交量差（CVD）、爆仓与历史资金费率专业图表。
- **[Velo Data](https://velo.xyz/)** — 追踪 CEX 与头部 Perp DEX 资金费率年化曲线、基差与持仓量的衍生品终端。
- **[Laevitas](https://app.laevitas.ch/)** — 量化加密衍生品分析平台，涵盖永续资金费率价差与期权曲面。
- **[Token Terminal](https://tokenterminal.com/)** — DeFi 衍生品协议的标准化财务报表、手续费收入与估值倍数。
- **[Dune Analytics](https://dune.com/)** — 社区 SQL 看板，追踪永续 DEX 市场份额、跨链桥资金流与留存率。

### 链上订单簿追踪器与区块浏览器
- **[Hyperdash](https://hyperdash.com/)** — Hyperliquid 钱包 PnL 追踪、聪明钱分层、实时仓位与清算热力图。
- **[ASXN Data (Hyperscreener)](https://data.asxn.xyz/dashboard/hyperliquid-ecosystem)** — 追踪 HyperCore 交易量、HIP-3 市场、Builder 收入与质押数据的宏观看板。
- **[HypurrScan](https://hypurrscan.io/)** — HyperCore L1 原生浏览器，支持区块、交易、TWAP 委托与荷兰拍查询。
- **[Purrsec](https://purrsec.com/)** — HyperEVM 与 HyperCore 区块与合约浏览器。

### 费率核验、资金费率公式与评测基准
- **[PerpStarter](https://perpstarter.com/)** — 一手核验的挂单/吃单阶梯费率表、年化资金费率公式、HIP-3 美股永续规格与 100 分制协议横评。

---

## 官方 SDK 与公开行情 API

- **[hyperliquid-python-sdk](https://github.com/hyperliquid-dex/hyperliquid-python-sdk)** — Hyperliquid 官方 Python 交易与 `/info` 行情 SDK。
- **[hyperliquid-rust-sdk](https://github.com/hyperliquid-dex/hyperliquid-rust-sdk)** — Hyperliquid 官方低延迟 Rust SDK。
- **[nktkas/hyperliquid](https://github.com/nktkas/hyperliquid)** — 社区广泛使用的 TypeScript SDK，完整支持 REST 与 WebSocket。
- **[Lighter 开发者文档](https://docs.lighter.xyz/developers)** — WASM 签名器、TypeScript SDK、REST/WebSocket 行情与账户档位接口。
- **[Orderly Network SDKs](https://orderly.network/docs)** — React Hooks、TypeScript/Python 连接器与全链订单簿 API。
- **[dYdX v4 Clients](https://docs.dydx.exchange)** — 面向 dYdX Cosmos 链的 Python、TypeScript 与 Rust 客户端。
- **[Drift Protocol SDK](https://docs.drift.trade)** — Solana DLOB/JIT 撮合的 TypeScript 与 Python SDK。
- **[GMX Synthetics 合约与 SDK](https://docs.gmx.io)** — Arbitrum/Avalanche GMX v2 智能合约与 Subsquid/Subgraph 数据源。

---

## 官方文档、费率核验与执行成本参考

- [Hyperliquid 官方费率与阶梯文档](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)
- [Hyperliquid 官方 Builder Codes 规范](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)
- [Lighter 官方交易费率与账户类型](https://docs.lighter.xyz/trading/trading-fees)
- [Lighter 官方推荐返佣规则](https://docs.lighter.xyz/programs/referral-program)
- [Hyperliquid 7 档费率表与 0.5 BTC 24 小时真实成本拆解](https://perpstarter.com/dex/hyperliquid/fees)
- [Hyperliquid vs. Lighter：0% 费率档 vs 订单簿深度与 300ms 延迟对比](https://perpstarter.com/compare/hyperliquid-vs-lighter)
- [Perp DEX 核验流程与 100 分制评测方法论](https://perpstarter.com/methodology)
- [Hyperliquid 手机端 PWA 安装与假 App 识别指南](https://perpstarter.com/dex/hyperliquid/app)
- [Hyperliquid 美国与地区合规可用性参考](https://perpstarter.com/dex/hyperliquid/us-availability)

---

## 参与贡献

提交 PR 前请阅读 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。所有新增项目须明确标注属于 **Layer 1 原生流动性底层** 还是 **Layer 2 交易终端**，附带准确基础费率或标签元数据，并仅使用干净的无返佣官方链接。

## 开源协议

[MIT](./LICENSE) — 本仓库数据与脚本仅供信息研究与技术参考，不构成任何投资建议。
