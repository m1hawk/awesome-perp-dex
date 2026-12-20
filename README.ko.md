<div align="center">

[English](./README.md) · [简体中文](./README.zh-CN.md) · **한국어**

웹 페이지: [English](https://m1hawk.github.io/awesome-perp-dex/) · [简体中文](https://m1hawk.github.io/awesome-perp-dex/zh/) · **[한국어](https://m1hawk.github.io/awesome-perp-dex/ko/)**

</div>

# Awesome Perp DEX [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

주요 온체인 무기한 선물 DEX의 기본 수수료와 최근 30일 거래량을 비교하고, 자체 오더북·풀을 운영하는 거래소와 외부 유동성에 주문을 연결하는 터미널·모바일 앱·지갑을 구분해 정리했습니다. Hyperliquid 빌더별 실제 수익 계좌 비율 데이터와 호가 슬리피지·추가 수수료 조회 스크립트도 함께 제공합니다.

- **웹 버전 (분류별 필터 지원)**: [m1hawk.github.io/awesome-perp-dex/ko/](https://m1hawk.github.io/awesome-perp-dex/ko/)
- **원본 JSON 데이터**: [`data/venues.json`](./data/venues.json) · [`data/terminals.json`](./data/terminals.json) · [`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json)
- **레퍼럴 없음**: 모든 링크는 공식 사이트·문서로 직접 연결됩니다 ([`CONTRIBUTING.md`](./CONTRIBUTING.md) 참고).

---

## 목차

- [거래소(DEX)와 트레이딩 터미널을 나눠 보는 이유](#거래소dex와-트레이딩-터미널을-나눠-보는-이유)
- [주요 무기한 선물 DEX 수수료 & 30일 거래량](#주요-무기한-선물-dex-수수료--30일-거래량)
- [터미널별 수익 유저 비율 순위 (최근 30일)](#터미널별-수익-유저-비율-순위-최근-30일)
- [트레이딩 터미널 · 모바일 앱 · 지갑 목록 (38개)](#트레이딩-터미널--모바일-앱--지갑-목록-39개)
- [24/7 온체인 미국 주식, 원자재 및 Pre-IPO 선물](#247-온체인-미국-주식-원자재-및-pre-ipo-선물)
- [커맨드라인 시세·수수료 조회 스크립트 (`tools/`)](#커맨드라인-시세수수료-조회-스크립트-tools)
- [주요 데이터 대시보드 & 참고 자료](#주요-데이터-대시보드--참고-자료)
- [공식 SDK 및 퍼블릭 API](#공식-sdk-및-퍼블릭-api)
- [공식 문서 및 수수료 비교 가이드](#공식-문서-및-수수료-비교-가이드)

---

## 거래소(DEX)와 트레이딩 터미널을 나눠 보는 이유

온체인 선물 서비스는 성격이 완전히 다른 두 부류로 나뉩니다.

1. **무기한 선물 DEX (자체 유동성)** — 자체 오더북, RFQ 호가창, 또는 유동성 풀을 직접 돌리는 거래소 (Hyperliquid, Lighter, Variational, Aster, edgeX, GRVT, GMX v2, Orderly Network 등).
2. **트레이딩 터미널 · 모바일 앱 · 지갑** — 자체 유동성 없이 주문을 위 DEX로 넘겨 체결시키는 인터페이스 (`fomo`, `MetaScalp`, `Insilico`, `Hyperdash`, `Liquid`, `Phantom`, `MetaMask` 등).

사용 전에 알아두면 좋은 두 가지:
- **추가 수수료(Builder Fee)**: Hyperliquid 공식 웹에서 직접 매매하면 프론트엔드 수수료가 `0%`지만, 서드파티 앱이나 지갑 내장 선물 탭을 쓰면 [Builder Codes](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)를 통해 기본 수수료 외에 편도 `0.008%`~`0.100%`가 추가로 붙습니다.
- **같은 백엔드 리스크**: 여러 앱에 자금을 나눠 넣더라도 모두 같은 DEX로 연결되어 있다면 매칭 엔진이나 브릿지 리스크는 분산되지 않습니다.

---

## 주요 무기한 선물 DEX 수수료 & 30일 거래량

30일 거래량은 [DefiLlama Perps](https://defillama.com/perps) (`2026-12-09` 스냅샷) 기준이며, 수수료는 거래량 할인과 외부 프론트엔드 추가 수수료를 제외한 각 거래소 기본 등급(Tier 0 / Tier 1) 기준입니다.

| 거래소 | 방식 | 네트워크 | 지정가(Maker) | 시장가(Taker) | 30일 거래량 | 펀딩 주기 | 수수료·구조 메모 | 문서 |
|---|---|---|---|---|---|---|---|---|
| **[Hyperliquid](https://app.hyperliquid.xyz)** | 자체 체인 오더북 | Hyperliquid L1 (Arbitrum USDC) | `0.0150%` | `0.0450%` | **`$345.24B`** | 1h | 기본 등급 가스비 무료; HIP-3 주식 선물 테이커 약 `0.0045%–0.0090%` | [문서](https://hyperliquid.gitbook.io/hyperliquid-docs) |
| **[Lighter](https://app.lighter.xyz)** | ZK 오더북 | Ethereum ZK-Rollup (USDC) | `0.0000%` | `0.0000%` | **`$88.95B`** | 1h | 일반 계정 무료(테이커 `300ms` 지연, TWAP `0.01%`); 프리미엄 `0.004%` / `0.028%` | [문서](https://docs.lighter.xyz) |
| **[Variational (Omni)](https://omni.variational.io)** | RFQ 견적 | Arbitrum One (USDC) | `0.0000%` | `0.0000%` | **`$67.44B`** | 종목별 | 별도 수수료 없음, 체결 비용이 RFQ 매수·매도 스프레드에 포함 | [문서](https://docs.variational.io) |
| **[Aster](https://www.asterdex.com)** | 멀티체인 오더북 | BNB / ETH / ARB / SOL | `0.0000%` | `0.0400%` | **`$63.29B`** | 8h | Pro 모드 메이저(Group B 알트 `0%` / `0.10%`; RWA 선물 `0%` / `0.0125%`) | [문서](https://docs.asterdex.com) |
| **[edgeX](https://pro.edgex.exchange)** | ZK 오더북 | Ethereum L2 ZK (StarkEx / EDGE) | `0.0120%` | `0.0380%` | **`$25.11B`** | 4h / 8h | 비-VIP 기본(`0.012%–0.015%` / `0.038%`, 거래량별 VIP 할인) | [문서](https://edgex-1.gitbook.io/edgex-documentation) |
| **[GRVT](https://grvt.io)** | ZK 오더북 | ZKsync Validium (Ethereum L2) | `-0.0001%` | `0.0450%` | **`$15.26B`** | 8h | 기본 등급부터 `0.01 bp` 메이커 리베이트 제공(상위 등급 최대 `-0.003%` / `0.024%`) | [문서](https://help.grvt.io) |
| **[GMX v2](https://app.gmx.io)** | 유동성 풀 | Arbitrum / Avalanche / Solana | `0.0400%` | `0.0600%` | **`$13.43B`** | 연속 + 차입 | 롱·숏 균형 개선 `0.04%` / 쏠림 심화 `0.06%` + 차입비·가격 충격 | [문서](https://docs.gmx.io) |
| **[ApeX Protocol (Omni)](https://omni.apex.exchange)** | ZK 오더북 | Arbitrum / BNB / ETH / Mantle | `0.0200%` | `0.0500%` | **`$12.02B`** | 1h / 8h | Omni 기본 등급 가스비 무료(VIP 등급 시 지정가 `0%`까지 인하) | [문서](https://apex-pro.gitbook.io) |
| **[Jupiter Perps](https://jup.ag/perps)** | 유동성 풀 | Solana (JLP 풀) | `0.0600%` | `0.0600%` | **`$11.91B`** | 1h 차입 | 진입·청산 고정 `0.06%` + 가격 충격 + 시간당 JLP 풀 차입비 | [문서](https://station.jup.ag/guides/perpetual-exchange/overview) |
| **[Extended](https://extended.exchange)** | ZK 오더북 | Starknet (USDC) | `0.0000%` | `0.0350%` | **`$4.05B`** | 1h | 크립토 기본 등급(RWA 테이커 `0.015%`; 메이커 비중 높으면 리베이트) | [문서](https://docs.extended.exchange) |
| **[Vest Exchange](https://trade.vestmarkets.com)** | ZK 리스크 엔진 | Arbitrum / Vest Rollup | `0.0000%` | `0.0100%` | **`$2.66B`** | 1h | 지정가 무료 / 기본 시장가 `0.01%`(일부 미국 지수 선물 `0.0025%`) | [문서](https://docs.vestmarkets.com) |
| **[Orderly Network](https://orderly.network)** | 공유 오더북 백엔드 | Orderly Chain (EVM + Solana) | `0.0000%` | `0.0300%` | **`$1.23B`** | 8h | 공유 오더북만 제공하며 실제 수수료는 접속한 브로커 앱(WOOFi, Raydium 등)마다 다름 | [문서](https://orderly.network/docs) |
| **[dYdX v4](https://dydx.trade)** | 자체 체인 오더북 | dYdX Chain (Cosmos USDC) | `0.0100%` | `0.0500%` | **`$1.01B`** | 1h | 기본 등급, 상위 거래량 달성 시 최대 `-0.011%` 메이커 리베이트 | [문서](https://docs.dydx.exchange) |
| **[Paradex](https://app.paradex.trade)** | ZK 오더북 | Starknet Appchain (USDC) | `0.0000%` | `0.0000%` | **`$147.3M`** | 연속 / 8h | 일반 웹 거래 무료; Pro API는 `-0.005%–0.003%` / `0.02%–0.03%` | [문서](https://docs.paradex.trade) |
| **[Ostium](https://app.ostium.io)** | RWA 풀 | Arbitrum One (USDC) | `0.0300%` | `0.0600%` | **`$137.5M`** | 롤오버 | 자산별 진입 `0.03%–0.10%`(청산 무료) + `$0.10` 오라클 비용 + 롤오버 | [문서](https://ostium-labs.gitbook.io/ostium-docs) |
| **[Drift Protocol](https://app.drift.trade)** | 오더북 + 풀 | Solana | `-0.0020%` | `0.0350%` | **`$11.6M`** | 1h | 기본 등급부터 `-0.002%` 메이커 리베이트, 시장가는 종목별 `0.035%–0.10%` | [문서](https://docs.drift.trade) |

---

## 터미널별 수익 유저 비율 순위 (최근 30일)

[CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders) (`2026-12-09` 스냅샷) 기준이며, 소표본 왜곡을 피하기 위해 최근 30일 활성 트레이더가 **150명 이상**인 빌더만 집계했습니다.

PC 스캘핑·실행 터미널(`MetaScalp`, `Moonbot`, `Insilico`)과 카피·페어 툴(`Hyperdash`, `Pear`)이 수익 계좌 비율이 뚜렷하게 높고(`23%–50%`) 추가 수수료도 낮은 편이며, 지갑 내장 선물 탭(건당 `0.05%–0.10%` 추가 부과)이나 가벼운 모바일 앱은 대략 `9%–22%` 수준에 머뭅니다.

| # | 터미널 / 지갑 | 30일 수익 유저 비율 | 30일 거래량 | 활성 트레이더 | 추가 수수료 | 분류 | 온체인 데이터 |
|---:|---|---:|---:|---:|---:|---|---|
| **1** | **MetaScalp** | **`50%`** | `$365.87M` | `882` | `0.020%` | 프로 터미널 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xa9ab442f9dfe752dc74b666c41e7a0498baf8687) |
| **2** | **Moonbot** | **`44%`** | `$509.58M` | `177` | `0.015%` | 프로 터미널, AI 자동매매 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xb84c7fb41ee7d8781e2b0d59eed2accd2ae99533) |
| **3** | **Hyperdash** | **`37%`** | `$3.62B` | `1,334` | `0.050%` | 카피 트레이딩, 프로 터미널 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xe966a12bf7b93838096e4519a684519ab22df618) |
| **4** | **Entropy.io** | **`30%`** | `$370.73M` | `5,556` | `0.008%` | 프로 터미널 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xcd254d2a328f7f67c7c6fef930a4757516f7b601) |
| **5** | **Pear Protocol** | **`28%`** | `$53.27M` | `261` | `0.060%` | 프로 터미널 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x3dca96c1facc33d41c71488662817c70a626ac9d) |
| **6** | **Axiom** | **`25%`** | `$731.99M` | `2,356` | `0.024%` | 프로 터미널, 애그리게이터 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x1cc34f6af34653c515b47a83e1de70ba9b0cda1f) |
| **7** | **Tria** | **`25%`** | `$77.12M` | `385` | `0.050%` | 모바일, 지갑 내장 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x9f83fe01f4a62d44e8ca471e2eeb42b5c05531d9) |
| **8** | **Insilico Terminal** | **`23%`** | `$2.51B` | `623` | `0.010%` | 프로 터미널 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x2868fc0d9786a740b491577a43502259efa78a39) |
| **9** | **NEAR.com** | **`23%`** | `$160.91M` | `508` | `0.070%` | 지갑 내장 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xf85a61857c0682b9b59d562310df106b4f785688) |
| **10** | **fomo** | **`22%`** | `$8.98B` | `30,945` | `0.050%` | 모바일, 카피 트레이딩 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x2a2b6b093a9813fbd8cddae800c3d17d46460d17) |
| **11** | **Phantom** | **`22%`** | `$3.66B` | `44,155` | `0.050%` | 지갑 내장, 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xb84168cf3be63c6b8dad05ff5d755e97432ff80b) |
| **12** | **Trust Wallet** | **`22%`** | `$3.36B` | `15,266` | `0.100%` | 지갑 내장, 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x5af1b5f44207784dcb850bbb4143c5dcd1885f71) |
| **13** | **MetaMask** | **`22%`** | `$1.74B` | `12,977` | `0.100%` | 지갑 내장, 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xe95a5e31904e005066614247d309e00d8ad753aa) |
| **14** | **Rabby Wallet** | **`21%`** | `$2.22B` | `6,413` | `0.040%` | 지갑 내장 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xad9be64fd7a35d99a138b87cb212baefbcdcf045) |
| **15** | **OneKey** | **`21%`** | `$708.28M` | `912` | `0.080%` | 지갑 내장, 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x9b12e858da780a96876e3018780cf0d83359b0bb) |
| **16** | **Rainbow Wallet** | **`21%`** | `$105.01M` | `617` | `0.050%` | 지갑 내장, 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x60dc8e3dad2e4e0738e813b9cb09b9c00b5e0fc9) |
| **17** | **Liquid** | **`20%`** | `$1.54B` | `4,986` | `0.045%` | 모바일, 애그리게이터 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x6d4e7f472e6a491b98cbeed327417e310ae8ce48) |
| **18** | **Bitget Wallet** | **`20%`** | `$587.56M` | `2,037` | `0.100%` | 지갑 내장, 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xdf39721d2c4fc0fedc92c68e3879ba594bb64750) |
| **19** | **Blockchain.com** | **`20%`** | `$243.58M` | `548` | `0.000%` | 지갑 내장, 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xdbc27ea7aa99274026404b2fa21114815d9997a6) |
| **20** | **Dexly** | **`20%`** | `$91.95M` | `182` | `0.050%` | 프로 터미널 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x22047776933bc123d0602ed17aaf0d2f5647df0c) |
| **21** | **Legend** | **`19%`** | `$152.50M` | `3,487` | `0.050%` | 모바일, 카피 트레이딩 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x4e65de9ca0abe3d36f7e3d7a7ce9f0dbe406a412) |
| **22** | **Invo** | **`18%`** | `$1.32B` | `31,519` | `0.035%` | 모바일, 카피 트레이딩 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x557edb253b1d7ed5f15b248a5a3fd919fa5d3c81) |
| **23** | **Coinbase Wallet** | **`17%`** | `$572.37M` | `3,131` | `0.085%` | 지갑 내장, 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x5aafc1f252d544f744d17a4e734afd6efc47ede4) |
| **24** | **Mass** | **`11%`** | `$65.67M` | `266` | `0.055%` | 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0xf944069b489f1ebff4c3c6a6014d58cbef7c7009) |
| **25** | **Dreamcash** | **`10%`** | `$43.52M` | `1,032` | `0.045%` | 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x4950994884602d1b6c6d96e4fe30f58205c39395) |
| **26** | **Based (BasedApp)** | **`9%`** | `$150.45M` | `1,993` | `0.025%` | 모바일 | [보기](https://app.coinmarketman.com/hypertracker/builder/0x1924b8561eef20e70ede628a296175d358be80e5) |

---

## 트레이딩 터미널 · 모바일 앱 · 지갑 목록 (39개)

[한국어 웹 페이지](https://m1hawk.github.io/awesome-perp-dex/ko/#terminals)에서 분류 버튼으로 바로 골라 보거나 `node tools/compare-venues.mjs --terminals --tag "Agent Trading"`으로 필터링할 수 있습니다.

| 이름 | 분류 | 연결된 DEX | 특징 |
|---|---|---|---|
| **[fomo](https://fomo.family)** | 모바일, 카피 트레이딩 | Hyperliquid | 실시간 매매 피드와 인기 트레이더 랭킹을 결합한 모바일 선물 앱 (`+0.05%`) |
| **[Liquid](https://www.liquid.trade)** | 모바일, 애그리게이터 | Hyperliquid | 크립토·HIP-3 미국 주식·원자재를 한 앱에서 거래하는 모바일/PC 앱 (`+0.045%`) |
| **[Based (BasedApp)](https://basedapp.io)** | 모바일 | Hyperliquid | 모바일 선물 앱, Visa 카드로 바로 출금·결제 가능 (`+0.025%`) |
| **[Invo](https://invoapp.com)** | 모바일, 카피 트레이딩 | Hyperliquid | Hyperliquid 기반 유저 수가 많은 모바일 소셜·카피 트레이딩 앱 (`+0.035%`) |
| **[Dexari](https://dexari.com)** | 모바일 | Hyperliquid | iOS·Android 네이티브 자체 수탁 Hyperliquid 현물/선물 앱 |
| **[Legend](https://legend.xyz)** | 모바일, 카피 트레이딩 | Hyperliquid | 친구들과 실시간 수익률을 공유하며 거래하는 소셜 모바일 앱 (`+0.05%`) |
| **[Stack (Lootbase)](https://lootbase.com)** | 모바일, 카피 트레이딩 | Hyperliquid | 선물·밈코인·원클릭 카피 트레이딩을 묶은 모바일 앱 |
| **[Mass](https://mass.money)** | 모바일 | Hyperliquid | 크립토와 온체인 미국 주식 선물을 지원하는 모바일 앱 (`+0.055%`) |
| **[Dreamcash](https://dreamcash.xyz)** | 모바일 | Hyperliquid | 구성을 단순화한 리테일용 모바일 선물 앱 (`+0.045%`) |
| **[Okto](https://okto.tech)** | 모바일, 지갑 내장 | Hyperliquid | 별도 브릿지·가스비 신경 쓸 필요 없이 Hyperliquid 선물을 쓰는 모바일 지갑 |
| **[Tria](https://app.tria.so)** | 모바일, 지갑 내장 | Hyperliquid | 멀티체인 지갑 안에 Hyperliquid 선물과 결제 카드를 함께 제공 (`+0.05%`) |
| **[TabTrader](https://tabtrader.com)** | 모바일, 프로 터미널 | Hyperliquid, dYdX, CEX | 멀티 거래소 차트·가격 알림과 직접 주문이 가능한 모바일/웹 터미널 |
| **[Insilico Terminal](https://insilicoterminal.com)** | 프로 터미널 | Hyperliquid, CEX/DEX | 단축키·체이스·분할 지정가·TWAP을 지원하는 고속 PC/웹 터미널 (`+0.01%`) |
| **[MetaScalp](https://metascalp.io)** | 프로 터미널 | Hyperliquid, CEX | 단타 트레이더들이 많이 쓰는 DOM 호가창·체결 클러스터 전용 PC 터미널 (`+0.02%`) |
| **[Moonbot](https://moonbot.pro)** | 프로 터미널, AI 자동매매 | Hyperliquid, CEX | 틱 차트 기반 규칙형 자동 매매 봇을 내장한 PC 터미널 (`+0.015%`) |
| **[Axiom](https://axiom.trade)** | 프로 터미널, 애그리게이터 | Hyperliquid, Solana 현물 | 솔라나 밈코인 스캔과 Hyperliquid 선물을 한 화면에서 처리하는 웹 터미널 (`+0.024%`) |
| **[Entropy.io](https://entropy.io)** | 프로 터미널 | Hyperliquid | 추가 수수료가 `0.008%`로 가장 낮은 편인 Hyperliquid 전용 터미널 |
| **[Pear Protocol](https://pear.garden)** | 프로 터미널 | Hyperliquid, GMX, SYMMIO | 롱/숏 페어 트레이딩(예: SOL 롱 + ETH 숏)과 섹터 바스켓 원클릭 실행 (`+0.06%`) |
| **[Tealstreet](https://tealstreet.io)** | 프로 터미널 | Hyperliquid, dYdX, CEX | 커스텀 단축키와 멀티 계정 전환이 편한 선물 전문 터미널 |
| **[Bullpen](https://bullpen.fi)** | 프로 터미널, 모바일 | Hyperliquid, 온체인 현물 | 온체인 현물과 Hyperliquid 선물을 함께 보는 웹·모바일 터미널 |
| **[Dexly](https://dexly.trade)** | 프로 터미널 | Hyperliquid | Hyperliquid 오더북에 바로 연결되는 경량 웹 프론트엔드 (`+0.05%`) |
| **[Hyperdash](https://hyperdash.com)** | 카피 트레이딩, 프로 터미널 | Hyperliquid | Hyperliquid 고수 지갑 승률·포지션 추적 및 바로 카피 트레이딩 (`+0.05%`) |
| **[Copin.io](https://app.copin.io)** | 카피 트레이딩, 애그리게이터 | Hyperliquid, GMX, dYdX, Kwenta | 여러 선물 DEX의 고승률 지갑을 분석하고 자동으로 포지션을 복사 |
| **[PVP.trade](https://pvp.trade)** | 텔레그램 봇, 카피 트레이딩 | Hyperliquid | 텔레그램 방 안에서 카피·역추종 주문과 그룹 수익률 랭킹을 즐기는 봇 |
| **[VOOI](https://vooi.io)** | 애그리게이터 | Hyperliquid, Orderly, Ostium, GMX, KiloEx | 한 잔고로 여러 선물 DEX에 브릿지 없이 주문 라우팅 |
| **[MUX Protocol](https://app.mux.network)** | 애그리게이터 | MUX 풀, GMX, Gains Network | Arbitrum 등 여러 풀의 수수료·슬리피지를 비교해 가장 저렴한 경로로 체결 |
| **[LogX](https://app.logx.trade)** | 애그리게이터, Orderly 브로커 | Orderly, 크로스체인 | Orderly 및 외부 유동성을 묶어 제공하는 멀티체인 선물 프론트엔드 |
| **[WOOFi Pro](https://pro.woo.org)** | Orderly 브로커, 모바일 | Orderly Network | WOO에서 운영하는 오더북 선물 프론트엔드, Orderly 공유 오더북 사용 |
| **[Raydium Perps](https://perp.raydium.io)** | Orderly 브로커 | Orderly Network | 솔라나 지갑으로 바로 쓰는 선물 프론트엔드, Orderly 오더북으로 결제 |
| **[HeyAnon](https://heyanon.ai)** | AI 자동매매 | Hyperliquid, GMX, 멀티체인 | 채팅·MCP로 선물 주문을 내리되 미리 정한 최대 포지션·레버리지 한도 안에서 실행 |
| **[Almanak](https://almanak.co)** | AI 자동매매 | Hyperliquid, EVM | 에이전트 지갑으로 Hyperliquid 자동 매매 전략을 돌리는 개발자용 프레임워크 |
| **[Cod3x](https://cod3x.org)** | AI 자동매매, 프로 터미널 | Hyperliquid, 멀티체인 | 복잡한 서버 없이 조건별 자동 진입·청산 전략을 만드는 로우코드 터미널 |
| **[Giza](https://gizatech.xyz)** | AI 자동매매 | Hyperliquid, EVM | 출금 권한 없는 세션 키로 자동 매매 전략을 실행하는 AI 에이전트 |
| **[Vesper by SypherScore](https://sypherscore.com/vesper)** | AI 자동매매 | Hyperliquid, Lighter, Ondo 등 | 출금 권한 없는 거래 전용 키로 Hyperliquid HIP-3·Lighter 등에서 마켓메이킹 및 델타 뉴트럴 봇 실행 |
| **[compi](https://trade.compi.ai)** | 애그리게이터, AI 자동매매 | Hyperliquid, Aster, Lighter, Uniswap 현물 | 여러 거래소의 같은 시장을 비교한 뒤 한 화면에서 거래하는 웹 앱이며, 사용자가 직접 쓰는 AI 에이전트를 연결하는 호스팅 MCP 서버를 제공합니다. 빌더 수수료: 에이전트 주문 0.02%(30일 거래량에 따라 0%까지 하락), 수동 거래 0%, S+ 대기자 명단 회원 평생 0% |
| **[Rabby Wallet](https://rabby.io)** | 지갑 내장 | Hyperliquid | Rabby 브라우저·모바일 지갑 내장 선물 탭, 주요 지갑 중 추가 수수료가 낮은 편 (`+0.04%`) |
| **[Phantom](https://phantom.com)** | 지갑 내장, 모바일 | Hyperliquid | Phantom 지갑 내장 선물 탭, 지갑 중 활성 트레이더 수가 가장 많음 (`+0.05%`) |
| **[MetaMask](https://metamask.io)** | 지갑 내장, 모바일 | Hyperliquid | 메타마스크 지갑 내장 선물 탭, 간편하지만 편도 `0.10%` 추가 수수료 부과 |
| **[Trust Wallet](https://trustwallet.com)** | 지갑 내장, 모바일 | Hyperliquid | 트러스트월렛 내장 선물 탭, 마찬가지로 편도 `0.10%` 추가 수수료 부과 |

> 내 지갑에 어떤 프론트엔드 추가 수수료 상한(`maxBuilderFee`)이 승인되어 있는지 확인하려면 [`tools/check-builder-fee.mjs`](./tools/check-builder-fee.mjs)를 실행하세요.

---

## 24/7 온체인 미국 주식, 원자재 및 Pre-IPO 선물

이제 미국 주식, 주가지수, 금·원유, 외환, 비상장 기업 가치까지 24시간 온체인 무기한 선물로 거래할 수 있습니다:

- **Hyperliquid HIP-3 마켓** — **`xyz`** (`xyz:NVDA`, `xyz:MU`, `xyz:SP500`, `xyz:GOLD` 등 150개 이상 USDC 결제 종목), **`flx` (Felix)**, **`vntl` (Ventuals)** (`vntl:SPACEX`, `vntl:OPENAI`, `vntl:ANTHROPIC` 등 Pre-IPO). `npm run stocks`로 실시간 전체 종목을 조회할 수 있습니다.
- **[Ostium](https://app.ostium.io)** — Arbitrum 기반 외환·금·원유·지수·미국 주식 중심 선물 DEX.
- **[Vest Exchange](https://trade.vestmarkets.com)** — 24/7 미국 주식 및 크립토 선물 (`0%` 지정가 / `0.01%` 시장가).
- **[Aster](https://www.asterdex.com)** & **[Extended](https://extended.exchange)** — RWA 선물 전용 저수수료 요율(시장가 각각 `0.0125%`, `0.0150%`).
- **[Lighter](https://app.lighter.xyz)** — 이더리움 ZK-Rollup 기반 주요 주식·지수·FX 선물.

종목 스펙 참고: [24/7 온체인 미국 주식 선물 가이드](https://perpstarter.com/markets/stocks)

---

## 커맨드라인 시세·수수료 조회 스크립트 (`tools/`)

**Node.js `>=18`**만 있으면 패키지 설치나 API 키 없이 공개 실시간 API를 바로 조회합니다:

```bash
git clone https://github.com/m1hawk/awesome-perp-dex.git
cd awesome-perp-dex

# 주요 종목 실시간 거래량, 미결제약정(OI) 및 극단적 펀딩비 조회
npm run markets

# 지정한 주문 금액 기준 실시간 호가 슬리피지와 24시간 보유 비용 계산
node tools/check-slippage.mjs BTC 50000
node tools/check-slippage.mjs xyz:MU 10000

# 실시간 HIP-3 미국 주식·원자재·Pre-IPO 계약 전체 조회 (--csv / --json 지원)
node tools/scan-rwa-stocks.mjs --limit 25

# 특정 지갑의 Hyperliquid 수수료 등급과 승인된 추가 Builder Fee 상한 확인
node tools/check-builder-fee.mjs 0xYourWalletAddress 0xBuilderAddress

# DEX 수수료·거래량표 출력 또는 태그별 터미널 필터링
npm run venues
node tools/compare-venues.mjs --terminals --tag "Agent Trading"

# 최근 30일 터미널 수익 유저 비율 순위 출력
npm run ranking
```

---

## 주요 데이터 대시보드 & 참고 자료

### 거래량 · 펀딩비 · 빌더 데이터
- **[CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders)** — Hyperliquid 빌더별 매출, 30일 거래량, 활성 유저 수 및 수익 계좌 비율 조회.
- **[DefiLlama Perps](https://defillama.com/perps)** — 200+ 선물 DEX의 24h/7d/30d 거래량, 미결제약정 및 프로토콜 수익 집계.
- **[CoinGlass](https://www.coinglass.com/)** — 통합 미결제약정, 거래소별 펀딩비 히트맵 및 청산 분포.
- **[Coinalyze](https://coinalyze.net/)** — 멀티 거래소 통합 OI, CVD, 청산 및 과거 펀딩비 차트.
- **[Velo Data](https://velo.xyz/)** — CEX와 주요 선물 DEX의 펀딩비 커브, 베이시스, OI 비교.
- **[Laevitas](https://app.laevitas.ch/)** — 무기한 선물 펀딩 스프레드 및 옵션 변동성 분석.
- **[Token Terminal](https://tokenterminal.com/)** — DeFi 파생상품 프로토콜의 수수료 매출 및 재무 지표.
- **[Dune Analytics](https://dune.com/)** — 선물 DEX 점유율과 브릿지 유입 커뮤니티 SQL 대시보드.

### Hyperliquid 트래커 & 익스플로러
- **[Hyperdash](https://hyperdash.com/)** — Hyperliquid 트레이더 PnL, 고래 포지션, 카피 트레이딩 및 청산 히트맵.
- **[ASXN Data (Hyperscreener)](https://data.asxn.xyz/dashboard/hyperliquid-ecosystem)** — HyperCore 거래량, HIP-3 마켓, 빌더 수익 및 스테이킹 현황.
- **[HypurrScan](https://hypurrscan.io/)** — HyperCore L1 블록, 트랜잭션, TWAP 주문, 옥션 익스플로러.
- **[Purrsec](https://purrsec.com/)** — HyperEVM 및 HyperCore 블록·컨트랙트 익스플로러.

### 수수료 및 실제 매매 비용 비교
- **[PerpStarter](https://perpstarter.com/)** — 주요 선물 DEX별 수수료 등급표, 펀딩비 계산식 및 실제 매매 비용 비교.

---

## 공식 SDK 및 퍼블릭 API

- **[hyperliquid-python-sdk](https://github.com/hyperliquid-dex/hyperliquid-python-sdk)** — Hyperliquid 공식 Python 주문·조회 SDK.
- **[hyperliquid-rust-sdk](https://github.com/hyperliquid-dex/hyperliquid-rust-sdk)** — 저지연 주문용 공식 Rust SDK.
- **[nktkas/hyperliquid](https://github.com/nktkas/hyperliquid)** — 가장 널리 쓰이는 커뮤니티 TypeScript SDK (REST/WebSocket).
- **[Lighter 개발자 문서](https://docs.lighter.xyz/developers)** — WASM 서명기, TypeScript SDK, 시세·계정 API.
- **[Orderly Network SDKs](https://orderly.network/docs)** — React Hooks, TS/Python 커넥터 및 공유 오더북 API.
- **[dYdX v4 Clients](https://docs.dydx.exchange)** — dYdX 체인용 Python, TypeScript, Rust 클라이언트.
- **[Drift Protocol SDK](https://docs.drift.trade)** — Solana Drift용 TypeScript 및 Python SDK.
- **[GMX Synthetics 컨트랙트 & SDK](https://docs.gmx.io)** — Arbitrum/Avalanche GMX v2 컨트랙트 및 Subsquid/Subgraph 피드.

---

## 공식 문서 및 수수료 비교 가이드

- [Hyperliquid 공식 수수료 및 등급 문서](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)
- [Hyperliquid Builder Codes 문서](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)
- [Lighter 공식 수수료 및 계정 유형](https://docs.lighter.xyz/trading/trading-fees)
- [Lighter 공식 레퍼럴 프로그램 규정](https://docs.lighter.xyz/programs/referral-program)
- [Hyperliquid 수수료 등급표 & 0.5 BTC 실비용 계산](https://perpstarter.com/dex/hyperliquid/fees)
- [선물 DEX 비용 측정 기준](https://perpstarter.com/methodology)

---

## 라이선스

[MIT](./LICENSE) — 정보 정리 및 참고 목적이며 투자 조언이 아닙니다.
