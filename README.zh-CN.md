<div align="center">

[English](./README.md) · **简体中文** · [한국어](./README.ko.md)

网页版：[English](https://m1hawk.github.io/awesome-perp-dex/) · **[简体中文](https://m1hawk.github.io/awesome-perp-dex/zh/)** · [한국어](https://m1hawk.github.io/awesome-perp-dex/ko/)

</div>

# Awesome Perp DEX [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

整理主流链上永续合约 DEX 的基础手续费与近 30 天交易量，并把自带撮合深度的底层交易所和接别人深度的交易终端、手机 App、钱包内置合约分开列清楚。附带 Hyperliquid 生态各终端的真实盈利账户占比数据，以及几个免 API Key 的盘口滑点与查费率脚本。

- **网页版（支持按类型筛选终端）**：[m1hawk.github.io/awesome-perp-dex/zh/](https://m1hawk.github.io/awesome-perp-dex/zh/)
- **原始 JSON 数据**：[`data/venues.json`](./data/venues.json) · [`data/terminals.json`](./data/terminals.json) · [`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json)
- **无返佣链接**：所有网址均直连官网或官方文档（详见 [`CONTRIBUTING.md`](./CONTRIBUTING.md)）。

---

## 目录

- [为什么要把底层 DEX 和交易终端分开看](#为什么要把底层-dex-和交易终端分开看)
- [永续合约 DEX 费率与近 30 天交易量](#永续合约-dex-费率与近-30-天交易量)
- [交易终端盈利账户占比排行（近 30 天）](#交易终端盈利账户占比排行近-30-天)
- [交易终端、手机 App 与钱包入口（38 个）](#交易终端手机-app-与钱包入口39-个)
- [7×24 小时链上美股、大宗商品与 Pre-IPO 合约](#724-小时链上美股大宗商品与-pre-ipo-合约)
- [命令行行情与查费率脚本（`tools/`）](#命令行行情与查费率脚本tools)
- [常用数据看板、浏览器与参考资料](#常用数据看板浏览器与参考资料)
- [官方 SDK 与公开行情接口](#官方-sdk-与公开行情接口)
- [官方文档与成本对比参考](#官方文档与成本对比参考)

---

## 为什么要把底层 DEX 和交易终端分开看

现在链上做合约的产品分两类，用起来差别很大：

1. **永续合约 DEX（自有深度）**：自己跑撮合订单簿、RFQ 报价或 LP 资金池的交易所，比如 Hyperliquid、Lighter、Variational、Aster、edgeX、GRVT、GMX v2、Orderly Network。
2. **交易终端、手机 App 与钱包入口**：本身不建流动性，只是把你的单子发给底层 DEX 成交，比如 `fomo`、`MetaScalp`、`Insilico`、`Hyperdash`、`Liquid`、`Phantom`、`MetaMask`。

下单前有两件容易踩坑的事：
- **额外手续费**：在 Hyperliquid 官网直接交易不收前端费，但用第三方终端或钱包内置合约下单，通常会通过 [Builder Codes](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes) 在基础手续费之外多扣 `0.008%` 到 `0.100%`（单边）。
- **底层风险相同**：把资金拆进三四个不同前端，只要它们底层都接同一家交易所，跨链桥和撮合风险并不会分散。

---

## 永续合约 DEX 费率与近 30 天交易量

近 30 天交易量取自 [DefiLlama Perps](https://defillama.com/perps)（`2026-12-09` 快照），费率为各家官网文档的初始基础档（不含交易量 VIP 折扣及第三方前端加价）。

| 交易所 | 撮合模式 | 网络 | 挂单费 | 吃单费 | 近 30 天交易量 | 资金费周期 | 费率与机制补充 | 文档 |
|---|---|---|---|---|---|---|---|---|
| **[Hyperliquid](https://app.hyperliquid.xyz)** | 自建链订单簿 | Hyperliquid L1 (Arbitrum USDC) | `0.0150%` | `0.0450%` | **`$345.24B`** | 1h | 初始档免 Gas；HIP-3 美股合约吃单约 `0.0045%–0.0090%` | [文档](https://hyperliquid.gitbook.io/hyperliquid-docs) |
| **[Lighter](https://app.lighter.xyz)** | ZK 订单簿 | Ethereum ZK-Rollup (USDC) | `0.0000%` | `0.0000%` | **`$88.95B`** | 1h | 普通档免手续费（吃单延迟 `300ms`，TWAP 收 `0.01%`）；付费档 `0.004%` / `0.028%` | [文档](https://docs.lighter.xyz) |
| **[Variational (Omni)](https://omni.variational.io)** | RFQ 报价 | Arbitrum One (USDC) | `0.0000%` | `0.0000%` | **`$67.44B`** | 按品种 | 不另收手续费，交易成本直接算在 RFQ 买卖点差里 | [文档](https://docs.variational.io) |
| **[Aster](https://www.asterdex.com)** | 多链订单簿 | BNB / ETH / ARB / SOL | `0.0000%` | `0.0400%` | **`$63.29B`** | 8h | Pro 模式主流币（B 组山寨 `0%` / `0.10%`；美股 RWA `0%` / `0.0125%`） | [文档](https://docs.asterdex.com) |
| **[edgeX](https://pro.edgex.exchange)** | ZK 订单簿 | Ethereum L2 ZK (StarkEx / EDGE) | `0.0120%` | `0.0380%` | **`$25.11B`** | 4h / 8h | 非 VIP 基础档（挂单 `0.012%–0.015%` / 吃单 `0.038%`，支持 VIP 折扣） | [文档](https://edgex-1.gitbook.io/edgex-documentation) |
| **[GRVT](https://grvt.io)** | ZK 订单簿 | ZKsync Validium (Ethereum L2) | `-0.0001%` | `0.0450%` | **`$15.26B`** | 8h | 起步档就给 `0.01 bp` 挂单返佣（最高档可达 `-0.003%` / `0.024%`） | [文档](https://help.grvt.io) |
| **[GMX v2](https://app.gmx.io)** | 资金池 (LP) | Arbitrum / Avalanche / Solana | `0.0400%` | `0.0600%` | **`$13.43B`** | 连续计息 | 平衡多空收 `0.04%`、加剧偏移收 `0.06%`，另收借币费与价格冲击 | [文档](https://docs.gmx.io) |
| **[ApeX Protocol (Omni)](https://omni.apex.exchange)** | ZK 订单簿 | Arbitrum / BNB / ETH / Mantle | `0.0200%` | `0.0500%` | **`$12.02B`** | 1h / 8h | Omni 基础档免执行 Gas，VIP 挂单最低可降至 `0%` | [文档](https://apex-pro.gitbook.io) |
| **[Jupiter Perps](https://jup.ag/perps)** | 资金池 (LP) | Solana (JLP 池) | `0.0600%` | `0.0600%` | **`$11.91B`** | 1h 借币 | 开平仓固定 `0.06%`，另加价格冲击与每小时 JLP 资金池借币费 | [文档](https://station.jup.ag/guides/perpetual-exchange/overview) |
| **[Extended](https://extended.exchange)** | ZK 订单簿 | Starknet (USDC) | `0.0000%` | `0.0350%` | **`$4.05B`** | 1h | 加密合约初始档（RWA 吃单 `0.015%`；高挂单占比可拿返佣） | [文档](https://docs.extended.exchange) |
| **[Vest Exchange](https://trade.vestmarkets.com)** | ZK 风控引擎 | Arbitrum / Vest Rollup | `0.0000%` | `0.0100%` | **`$2.66B`** | 1h | 挂单免手续费，标准吃单 `0.01%`（部分美股指数合约低至 `0.0025%`） | [文档](https://docs.vestmarkets.com) |
| **[Orderly Network](https://orderly.network)** | 共享订单簿底层 | Orderly Chain (EVM + Solana) | `0.0000%` | `0.0300%` | **`$1.23B`** | 8h | 只提供共享订单簿底层，实际费率取决于你用的前端（如 WOOFi、Raydium） | [文档](https://orderly.network/docs) |
| **[dYdX v4](https://dydx.trade)** | 自建链订单簿 | dYdX Chain (Cosmos USDC) | `0.0100%` | `0.0500%` | **`$1.01B`** | 1h | 基础档，大交易量阶梯最高可拿 `-0.011%` 挂单返佣 | [文档](https://docs.dydx.exchange) |
| **[Paradex](https://app.paradex.trade)** | ZK 订单簿 | Starknet Appchain (USDC) | `0.0000%` | `0.0000%` | **`$147.3M`** | 连续 / 8h | 普通网页端免手续费；Pro API 档 `-0.005%–0.003%` / `0.02%–0.03%` | [文档](https://docs.paradex.trade) |
| **[Ostium](https://app.ostium.io)** | RWA 资金池 | Arbitrum One (USDC) | `0.0300%` | `0.0600%` | **`$137.5M`** | 展期费 | 按品种收 `0.03%–0.10%` 开仓费（平仓免费）+ `$0.10` 预言机费 | [文档](https://ostium-labs.gitbook.io/ostium-docs) |
| **[Drift Protocol](https://app.drift.trade)** | 订单簿 + 池 | Solana | `-0.0020%` | `0.0350%` | **`$11.6M`** | 1h | 起步档带 `-0.002%` 挂单返佣，吃单按标的收 `0.035%–0.10%` | [文档](https://docs.drift.trade) |

---

## 交易终端盈利账户占比排行（近 30 天）

数据来自 [CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders)（`2026-12-09` 快照），仅统计近 30 天活跃交易人数 **≥ 150 人** 的终端和钱包（剔除只有几个地址的私募/大户专线）。

从链上结果看，桌面高频终端（`MetaScalp`、`Moonbot`、`Insilico`）和跟单/配对工具（`Hyperdash`、`Pear`）的盈利账户占比明显更高（`23%–50%`），额外加收的 Builder 手续费也更低；而钱包内置合约（MetaMask、Trust Wallet 等往往单边多收 `0.05%–0.10%`）和纯手机端散户 App 的盈利比例大多在 `9%–22%` 之间。

| # | 终端 / 钱包 | 近 30 天盈利账户占比 | 30 天交易量 | 活跃交易人数 | 额外手续费 | 类型 | 链上数据 |
|---:|---|---:|---:|---:|---:|---|---|
| **1** | **MetaScalp** | **`50%`** | `$365.87M` | `882` | `0.020%` | 专业终端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xa9ab442f9dfe752dc74b666c41e7a0498baf8687) |
| **2** | **Moonbot** | **`44%`** | `$509.58M` | `177` | `0.015%` | 专业终端、AI 交易 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xb84c7fb41ee7d8781e2b0d59eed2accd2ae99533) |
| **3** | **Hyperdash** | **`37%`** | `$3.62B` | `1,334` | `0.050%` | 跟单、专业终端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xe966a12bf7b93838096e4519a684519ab22df618) |
| **4** | **Entropy.io** | **`30%`** | `$370.73M` | `5,556` | `0.008%` | 专业终端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xcd254d2a328f7f67c7c6fef930a4757516f7b601) |
| **5** | **Pear Protocol** | **`28%`** | `$53.27M` | `261` | `0.060%` | 专业终端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x3dca96c1facc33d41c71488662817c70a626ac9d) |
| **6** | **Axiom** | **`25%`** | `$731.99M` | `2,356` | `0.024%` | 专业终端、聚合器 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x1cc34f6af34653c515b47a83e1de70ba9b0cda1f) |
| **7** | **Tria** | **`25%`** | `$77.12M` | `385` | `0.050%` | 手机端、钱包内置 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x9f83fe01f4a62d44e8ca471e2eeb42b5c05531d9) |
| **8** | **Insilico Terminal** | **`23%`** | `$2.51B` | `623` | `0.010%` | 专业终端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x2868fc0d9786a740b491577a43502259efa78a39) |
| **9** | **NEAR.com** | **`23%`** | `$160.91M` | `508` | `0.070%` | 钱包内置 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xf85a61857c0682b9b59d562310df106b4f785688) |
| **10** | **fomo** | **`22%`** | `$8.98B` | `30,945` | `0.050%` | 手机端、跟单 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x2a2b6b093a9813fbd8cddae800c3d17d46460d17) |
| **11** | **Phantom** | **`22%`** | `$3.66B` | `44,155` | `0.050%` | 钱包内置、手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xb84168cf3be63c6b8dad05ff5d755e97432ff80b) |
| **12** | **Trust Wallet** | **`22%`** | `$3.36B` | `15,266` | `0.100%` | 钱包内置、手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x5af1b5f44207784dcb850bbb4143c5dcd1885f71) |
| **13** | **MetaMask** | **`22%`** | `$1.74B` | `12,977` | `0.100%` | 钱包内置、手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xe95a5e31904e005066614247d309e00d8ad753aa) |
| **14** | **Rabby Wallet** | **`21%`** | `$2.22B` | `6,413` | `0.040%` | 钱包内置 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xad9be64fd7a35d99a138b87cb212baefbcdcf045) |
| **15** | **OneKey** | **`21%`** | `$708.28M` | `912` | `0.080%` | 钱包内置、手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x9b12e858da780a96876e3018780cf0d83359b0bb) |
| **16** | **Rainbow Wallet** | **`21%`** | `$105.01M` | `617` | `0.050%` | 钱包内置、手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x60dc8e3dad2e4e0738e813b9cb09b9c00b5e0fc9) |
| **17** | **Liquid** | **`20%`** | `$1.54B` | `4,986` | `0.045%` | 手机端、聚合器 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x6d4e7f472e6a491b98cbeed327417e310ae8ce48) |
| **18** | **Bitget Wallet** | **`20%`** | `$587.56M` | `2,037` | `0.100%` | 钱包内置、手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xdf39721d2c4fc0fedc92c68e3879ba594bb64750) |
| **19** | **Blockchain.com** | **`20%`** | `$243.58M` | `548` | `0.000%` | 钱包内置、手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xdbc27ea7aa99274026404b2fa21114815d9997a6) |
| **20** | **Dexly** | **`20%`** | `$91.95M` | `182` | `0.050%` | 专业终端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x22047776933bc123d0602ed17aaf0d2f5647df0c) |
| **21** | **Legend** | **`19%`** | `$152.50M` | `3,487` | `0.050%` | 手机端、跟单 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x4e65de9ca0abe3d36f7e3d7a7ce9f0dbe406a412) |
| **22** | **Invo** | **`18%`** | `$1.32B` | `31,519` | `0.035%` | 手机端、跟单 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x557edb253b1d7ed5f15b248a5a3fd919fa5d3c81) |
| **23** | **Coinbase Wallet** | **`17%`** | `$572.37M` | `3,131` | `0.085%` | 钱包内置、手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x5aafc1f252d544f744d17a4e734afd6efc47ede4) |
| **24** | **Mass** | **`11%`** | `$65.67M` | `266` | `0.055%` | 手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0xf944069b489f1ebff4c3c6a6014d58cbef7c7009) |
| **25** | **Dreamcash** | **`10%`** | `$43.52M` | `1,032` | `0.045%` | 手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x4950994884602d1b6c6d96e4fe30f58205c39395) |
| **26** | **Based (BasedApp)** | **`9%`** | `$150.45M` | `1,993` | `0.025%` | 手机端 | [查看](https://app.coinmarketman.com/hypertracker/builder/0x1924b8561eef20e70ede628a296175d358be80e5) |

---

## 交易终端、手机 App 与钱包入口（39 个）

在[中文网页版](https://m1hawk.github.io/awesome-perp-dex/zh/#terminals)可以按分类一键筛选，本地也可以运行 `node tools/compare-venues.mjs --terminals --tag "Agent Trading"`。

| 名称 | 分类 | 接入底层 | 特点与适用场景 |
|---|---|---|---|
| **[fomo](https://fomo.family)** | 手机端、跟单 | Hyperliquid | 主打手机端做合约，带好友动态和热门交易员榜单（额外收 `0.05%`） |
| **[Liquid](https://www.liquid.trade)** | 手机端、聚合器 | Hyperliquid | 手机和桌面都能用，同一个界面交易加密、HIP-3 美股和大宗商品（额外收 `0.045%`） |
| **[Based (BasedApp)](https://basedapp.io)** | 手机端 | Hyperliquid | 手机合约 App，支持直接办 Visa 卡出金消费（额外收 `0.025%`） |
| **[Invo](https://invoapp.com)** | 手机端、跟单 | Hyperliquid | Hyperliquid 上用户数很高的社交跟单手机 App（额外收 `0.035%`） |
| **[Dexari](https://dexari.com)** | 手机端 | Hyperliquid | 原生 iOS/Android 自托管 App，直接连 Hyperliquid 现货和合约 |
| **[Legend](https://legend.xyz)** | 手机端、跟单 | Hyperliquid | 主打熟人社交和实盘晒单的手机交易 App（额外收 `0.05%`） |
| **[Stack (Lootbase)](https://lootbase.com)** | 手机端、跟单 | Hyperliquid | 手机端把合约、Meme 币和一键跟单做在一个 App 里 |
| **[Mass](https://mass.money)** | 手机端 | Hyperliquid | 手机端交易加密和链上美股合约（额外收 `0.055%`） |
| **[Dreamcash](https://dreamcash.xyz)** | 手机端 | Hyperliquid | 界面偏精简的手机合约交易 App（额外收 `0.045%`） |
| **[Okto](https://okto.tech)** | 手机端、钱包内置 | Hyperliquid | 不用自己手动跨链买 Gas 的移动钱包，内置 Hyperliquid 合约 |
| **[Tria](https://app.tria.so)** | 手机端、钱包内置 | Hyperliquid | 多链免跨链钱包，内置合约交易和 U 卡消费（额外收 `0.05%`） |
| **[TabTrader](https://tabtrader.com)** | 手机端、专业终端 | Hyperliquid、dYdX、多家 CEX | 老牌多所看盘与提醒 App，支持手机和网页直接下单 |
| **[Insilico Terminal](https://insilicoterminal.com)** | 专业终端 | Hyperliquid、多家 CEX/DEX | 高频交易员常用的桌面/网页终端，带快捷键、追单、分段挂单和 TWAP（额外收 `0.01%`） |
| **[MetaScalp](https://metascalp.io)** | 专业终端 | Hyperliquid、多家 CEX | 桌面端剥头皮工具，带 DOM 深度梯、热力图和逐笔成交簇（额外收 `0.02%`） |
| **[Moonbot](https://moonbot.pro)** | 专业终端、AI 交易 | Hyperliquid、多家 CEX | 带 Tick 级图表和规则化自动下单机器人的桌面终端（额外收 `0.015%`） |
| **[Axiom](https://axiom.trade)** | 专业终端、聚合器 | Hyperliquid、Solana 现货 | 打狗扫链与 Hyperliquid 合约合二为一的高速网页端（额外收 `0.024%`） |
| **[Entropy.io](https://entropy.io)** | 专业终端 | Hyperliquid | 走极低加价路线的 Hyperliquid 专业前端（仅额外收 `0.008%`） |
| **[Pear Protocol](https://pear.garden)** | 专业终端 | Hyperliquid、GMX、SYMMIO | 专做一键多空配对交易（如多 SOL 空 ETH）和板块篮子交易（额外收 `0.06%`） |
| **[Tealstreet](https://tealstreet.io)** | 专业终端 | Hyperliquid、dYdX、多家 CEX | 可深度自定义快捷键、方便多账户切单的合约交易界面 |
| **[Bullpen](https://bullpen.fi)** | 专业终端、手机端 | Hyperliquid、链上现货 | 同时看链上现货和 Hyperliquid 合约的网页/移动终端 |
| **[Dexly](https://dexly.trade)** | 专业终端 | Hyperliquid | 接 Hyperliquid 深度的轻量网页交易端（额外收 `0.05%`） |
| **[Hyperdash](https://hyperdash.com)** | 跟单、专业终端 | Hyperliquid | 查 Hyperliquid 聪明钱胜率、实时持仓，并支持直接一键跟单（额外收 `0.05%`） |
| **[Copin.io](https://app.copin.io)** | 跟单、聚合器 | Hyperliquid、GMX、dYdX、Kwenta | 扒各家 DEX 历史高胜率地址，支持跨所自动同步跟单 |
| **[PVP.trade](https://pvp.trade)** | TG 机器人、跟单 | Hyperliquid | Telegram 群聊合约机器人，支持一键跟单、反买和群内盈亏榜 |
| **[VOOI](https://vooi.io)** | 聚合器 | Hyperliquid、Orderly、Ostium、GMX、KiloEx | 存一份余额就能跨多家 DEX 下单，免去来回跨链转 USDC |
| **[MUX Protocol](https://app.mux.network)** | 聚合器 | MUX 池、GMX、Gains Network | 自动对比 Arbitrum 等链上多个合约池的价格和深度，挑成本最低的成交 |
| **[LogX](https://app.logx.trade)** | 聚合器、Orderly 前端 | Orderly、跨链流动性 | 接入 Orderly 和多链流动性的跨链合约前端 |
| **[WOOFi Pro](https://pro.woo.org)** | Orderly 前端、手机端 | Orderly Network | WOO 做的链上订单簿前端，底层走 Orderly 共享深度 |
| **[Raydium Perps](https://perp.raydium.io)** | Orderly 前端 | Orderly Network | Solana 钱包直接能用的永续合约前端，底层由 Orderly 撮合 |
| **[HeyAnon](https://heyanon.ai)** | AI 交易 | Hyperliquid、GMX、多链 | 用自然语言对话或接 MCP 直接下合约单，可预先锁死最大仓位和杠杆 |
| **[Almanak](https://almanak.co)** | AI 交易 | Hyperliquid、EVM | 偏开发者的自动策略框架，支持用自托管 Agent 钱包跑 Hyperliquid 合约 |
| **[Cod3x](https://cod3x.org)** | AI 交易、专业终端 | Hyperliquid、多链 | 低代码 AI 策略终端，可按行情事件自动触发开平仓 |
| **[Giza](https://gizatech.xyz)** | AI 交易 | Hyperliquid、EVM | 通过受限 Session Key 授权自动跑链上策略（只有交易权限、无提币权限） |
| **[Vesper by SypherScore](https://sypherscore.com/vesper)** | AI 交易 | Hyperliquid、Lighter、Ondo 等 | 浏览器端做市与期现套利工具，通过仅限交易权限的密钥跨多家 DEX 自动挂单 |
| **[compi](https://trade.compi.ai)** | 聚合器、AI 交易 | Hyperliquid、Aster、Lighter、Uniswap 现货 | 网页应用，可先对比同一市场在各交易场所的价格，再在一个界面交易，并提供托管 MCP 服务器连接用户自己的 AI 代理。Builder 费用：代理订单 0.02%（随 30 天交易量下降至 0%），手动交易 0%，S+ 候补名单成员终身 0% |
| **[Rabby Wallet](https://rabby.io)** | 钱包内置 | Hyperliquid | Rabby 浏览器/手机钱包内置的合约入口，主流钱包里加价最低（额外收 `0.04%`） |
| **[Phantom](https://phantom.com)** | 钱包内置、手机端 | Hyperliquid | Phantom 钱包内置合约标签页，目前钱包端活跃人数最多（额外收 `0.05%`） |
| **[MetaMask](https://metamask.io)** | 钱包内置、手机端 | Hyperliquid | 小狐狸钱包内置合约入口，图省事但额外加价偏高（单边多收 `0.10%`） |
| **[Trust Wallet](https://trustwallet.com)** | 钱包内置、手机端 | Hyperliquid | Trust 钱包内置合约入口，同样按单边 `0.10%` 收额外前端费 |

> 想看自己钱包有没有被前端多扣手续费，可以直接跑 [`tools/check-builder-fee.mjs`](./tools/check-builder-fee.mjs) 查链上授权的 `maxBuilderFee`。

---

## 7×24 小时链上美股、大宗商品与 Pre-IPO 合约

目前多家链上合约交易所已经支持全天候交易美股、指数、黄金原油和未上市公司估值：

- **Hyperliquid HIP-3 市场** — 包含 **`xyz`**（150+ 个 USDC 结算美股/指数/贵金属/外汇，如 `xyz:NVDA`、`xyz:MU`、`xyz:SP500`、`xyz:GOLD`）、**`flx`（Felix）** 以及 **`vntl`（Ventuals）**（Pre-IPO 合约如 `vntl:SPACEX`、`vntl:OPENAI`、`vntl:ANTHROPIC`）。运行 `npm run stocks` 可拉取全量实时合约。
- **[Ostium](https://app.ostium.io)** — Arbitrum 上主做外汇、黄金、原油、股指和美股的合约交易所。
- **[Vest Exchange](https://trade.vestmarkets.com)** — 支持 7×24 小时美股与加密合约（`0%` 挂单 / `0.01%` 吃单）。
- **[Aster](https://www.asterdex.com)** 与 **[Extended](https://extended.exchange)** — 对 RWA 合约提供单独低费率档（吃单分别为 `0.0125%` 和 `0.0150%`）。
- **[Lighter](https://app.lighter.xyz)** — 以太坊 ZK-Rollup 上提供部分热门美股、指数与外汇合约。

合约细则参考：[7×24 小时链上美股合约指南](https://perpstarter.com/markets/stocks)

---

## 命令行行情与查费率脚本（`tools/`）

本地有 **Node.js `>=18`** 就能直接运行，不需要 `npm install`，也不需要 API Key：

```bash
git clone https://github.com/m1hawk/awesome-perp-dex.git
cd awesome-perp-dex

# 查热门币种实时成交量、持仓量与极端年化资金费率
npm run markets

# 按指定下单金额算实时盘口滑点与 24 小时持仓总成本
node tools/check-slippage.mjs BTC 50000
node tools/check-slippage.mjs xyz:MU 10000

# 扫描全部实时 HIP-3 美股、大宗商品与 Pre-IPO 合约（支持 --csv / --json）
node tools/scan-rwa-stocks.mjs --limit 25

# 查某个钱包的 Hyperliquid 实际费率与给前端授权的 Builder Fee 上限
node tools/check-builder-fee.mjs 0xYourWalletAddress 0xBuilderAddress

# 输出底层 DEX 费率/交易量表，或按标签筛选终端
npm run venues
node tools/compare-venues.mjs --terminals --tag "Agent Trading"

# 输出近 30 天终端盈利账户占比排行
npm run ranking
```

---

## 常用数据看板、浏览器与参考资料

### 成交量、资金费率与 Builder 数据
- **[CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders)** — 查 Hyperliquid 各大终端的 Builder 收入、30 天交易量、活跃人数和盈利账户占比。
- **[DefiLlama Perps](https://defillama.com/perps)** — 覆盖 200+ 家合约 DEX 的 24h/7d/30d 交易量、持仓量与协议收入。
- **[CoinGlass](https://www.coinglass.com/)** — 全网合约持仓量、跨所资金费率热力图与爆仓分布。
- **[Coinalyze](https://coinalyze.net/)** — 多交易所聚合 OI、CVD、爆仓和历史资金费率图表。
- **[Velo Data](https://velo.xyz/)** — 对比 CEX 和头部链上 DEX 的年化资金费率、基差与持仓变化。
- **[Laevitas](https://app.laevitas.ch/)** — 永续资金费率价差与期权波动率数据。
- **[Token Terminal](https://tokenterminal.com/)** — DeFi 衍生品协议的手续费收入与财务指标。
- **[Dune Analytics](https://dune.com/)** — 社区 SQL 看板，看各家 DEX 市场份额和跨链桥资金流。

### Hyperliquid 链上追踪与浏览器
- **[Hyperdash](https://hyperdash.com/)** — 追踪 Hyperliquid 聪明钱盈亏、大户仓位、跟单与清算热力图。
- **[ASXN Data (Hyperscreener)](https://data.asxn.xyz/dashboard/hyperliquid-ecosystem)** — 看 HyperCore 交易量、HIP-3 美股市场和 Builder 收入大盘。
- **[HypurrScan](https://hypurrscan.io/)** — HyperCore L1 区块、交易、TWAP 拆单与拍卖浏览器。
- **[Purrsec](https://purrsec.com/)** — HyperEVM 与 HyperCore 区块和合约浏览器。

### 费率与实盘成本对比
- **[PerpStarter](https://perpstarter.com/)** — 各家链上合约 DEX 的手续费阶梯、资金费率算法与实盘开平仓成本对比。

---

## 官方 SDK 与公开行情接口

- **[hyperliquid-python-sdk](https://github.com/hyperliquid-dex/hyperliquid-python-sdk)** — Hyperliquid 官方 Python 交易与行情 SDK。
- **[hyperliquid-rust-sdk](https://github.com/hyperliquid-dex/hyperliquid-rust-sdk)** — Hyperliquid 官方低延迟 Rust SDK。
- **[nktkas/hyperliquid](https://github.com/nktkas/hyperliquid)** — 社区最常用的 TypeScript SDK，支持完整 REST 与 WebSocket。
- **[Lighter 开发者文档](https://docs.lighter.xyz/developers)** — WASM 签名器、TypeScript SDK 与行情/账户接口。
- **[Orderly Network SDKs](https://orderly.network/docs)** — React Hooks、TS/Python 连接器与共享订单簿 API。
- **[dYdX v4 Clients](https://docs.dydx.exchange)** — dYdX 链的 Python、TypeScript 与 Rust 客户端。
- **[Drift Protocol SDK](https://docs.drift.trade)** — Solana Drift 的 TypeScript 与 Python SDK。
- **[GMX Synthetics 合约与 SDK](https://docs.gmx.io)** — Arbitrum/Avalanche GMX v2 智能合约与 Subsquid/Subgraph 数据源。

---

## 官方文档与成本对比参考

- [Hyperliquid 官方费率与阶梯说明](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)
- [Hyperliquid Builder Codes 文档](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)
- [Lighter 官方交易费率与账户档位](https://docs.lighter.xyz/trading/trading-fees)
- [Lighter 官方推荐返佣规则](https://docs.lighter.xyz/programs/referral-program)
- [Hyperliquid 手续费阶梯与 0.5 BTC 实盘成本拆解](https://perpstarter.com/dex/hyperliquid/fees)
- [链上合约成本测算说明](https://perpstarter.com/methodology)

---

## 开源协议

[MIT](./LICENSE) — 仅作信息整理与工具参考，不构成投资建议。
