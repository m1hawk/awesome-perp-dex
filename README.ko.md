<div align="center">

[English](./README.md) · [简体中文](./README.zh-CN.md) · **한국어**

웹 디렉토리: [English](https://m1hawk.github.io/awesome-perp-dex/) · [简体中文](https://m1hawk.github.io/awesome-perp-dex/zh/) · **[한국어](https://m1hawk.github.io/awesome-perp-dex/ko/)**

</div>

# Awesome Perp DEX [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

탈중앙화 무기한 선물 거래소(Perp DEX)를 위한 오픈소스 디렉토리 및 **API 키 없는 실시간 마켓 데이터 CLI 툴킷**입니다.

독립 매칭 엔진과 프론트엔드 래퍼를 뒤섞어 나열하는 일반 디렉토리와 달리, 본 저장소는 **레이어 1 원천 유동성 프로토콜(Layer 1)**과 **레이어 2 트레이딩 터미널·애그리게이터·AI 에이전트 인터페이스(Layer 2)**를 엄격히 분리하고, 모든 원천 프로토콜의 **정확한 기본 지정가(Maker)/시장가(Taker) 수수료 및 최근 30일 거래량**, 그리고 **온체인 데이터 기반 트레이딩 터미널 수익 유저 비율(%) 랭킹**을 제공합니다.

- **웹 디렉토리 (태그 필터링 지원)**: [m1hawk.github.io/awesome-perp-dex/ko/](https://m1hawk.github.io/awesome-perp-dex/ko/)
- **구조화 JSON 데이터셋**: [`data/venues.json`](./data/venues.json) · [`data/terminals.json`](./data/terminals.json) · [`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json)
- **편집 원칙**: 중립적·공식 문서 및 온체인 스냅샷 검증, **레퍼럴 코드 및 제휴 링크 완전 배제** ([`CONTRIBUTING.md`](./CONTRIBUTING.md) 참고).

---

## 목차

- [왜 두 레이어로 나누는가? 원천 유동성 엔진 vs 트레이딩 터미널](#왜-두-레이어로-나누는가-원천-유동성-엔진-vs-트레이딩-터미널)
- [레이어 1 — 원천 유동성 프로토콜 (정확한 기본 수수료 & 30일 거래량)](#레이어-1--원천-유동성-프로토콜-정확한-기본-수수료--30일-거래량)
- [트레이딩 터미널 수익 유저 비율(%) 랭킹](#트레이딩-터미널-수익-유저-비율-랭킹)
- [레이어 2 — 트레이딩 터미널, 애그리게이터 & AI 에이전트 인터페이스 (34개)](#레이어-2--트레이딩-터미널-애그리게이터--ai-에이전트-인터페이스-34개)
- [24/7 온체인 미국 주식, 원자재 및 Pre-IPO 무기한 선물 (RWA)](#247-온체인-미국-주식-원자재-및-pre-ipo-무기한-선물-rwa)
- [오픈소스 Zero-Key 마켓 데이터 CLI 툴킷 (`tools/`)](#오픈소스-zero-key-마켓-데이터-cli-툴킷-tools)
- [서드파티 애널리틱스, 익스플로러 및 리서치 대시보드](#서드파티-애널리틱스-익스플로러-및-리서치-대시보드)
- [공식 SDK 및 퍼블릭 마켓 데이터 API](#공식-sdk-및-퍼블릭-마켓-데이터-api)
- [공식 문서, 수수료 검증 및 체결 비용 참고 자료](#공식-문서-수수료-검증-및-체결-비용-참고-자료)
- [기여하기](#기여하기)

---

## 왜 두 레이어로 나누는가? 원천 유동성 엔진 vs 트레이딩 터미널

최신 온체인 무기한 선물 생태계는 명확히 두 계층으로 나뉩니다:

1. **레이어 1 — 원천 유동성 프로토콜 & 헤드리스 매칭 백엔드**: 자체 매칭 엔진, 유동성 풀, 리스크/청산 엔진 또는 공유 오더북을 운영하는 프로토콜 (예: Hyperliquid, Lighter, Variational, Aster, edgeX, GRVT, GMX v2, Orderly Network).
2. **레이어 2 — 트레이딩 터미널, 빌더 프론트엔드, 애그리게이터 & AI 에이전트**: 주문을 레이어 1 유동성으로 라우팅하는 모바일 앱, 전문 데스크톱 터미널, 카피 트레이딩 툴, 크로스 DEX 애그리게이터, 자율 AI 에이전트 및 지갑 내장 선물 탭 (예: `fomo`, `MetaScalp`, `Moonbot`, `Hyperdash`, `Insilico`, `Liquid`, `VOOI`, `HeyAnon`).

**트레이더에게 중요한 두 가지 실전 포인트:**
- **프론트엔드 추가 수수료(빌더 마크업)**: Hyperliquid 공식 웹 앱의 프론트엔드 수수료는 `0 bps`이지만, [Hyperliquid Builder Codes](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)를 사용하는 서드파티 터미널은 `ApproveBuilderFee` 서명을 통해 프로토콜 기본 수수료 위에 편도 `0.008%`(`0.8 bps`)~`0.100%`(`10 bps`)를 추가 부과할 수 있습니다.
- **공유 유동성 및 브릿지 리스크**: 동일한 레이어 1 프로토콜에 연결된 여러 프론트엔드에 담보를 나누어 예치하더라도 매칭 엔진·밸리데이터·브릿지 리스크는 분산되지 않습니다.

---

## 레이어 1 — 원천 유동성 프로토콜 (정확한 기본 수수료 & 30일 거래량)

데이터셋: [`data/venues.json`](./data/venues.json) · **30일 거래량 출처**: [DefiLlama Perps](https://defillama.com/perps) (`2026-12-09` 기준 롤링 30일 거래량 내림차순) · **수수료 기준**: 공식 문서 기준 기본 등급(Tier 0 / Tier 1, 외부 빌더 마크업 제외).

| 프로토콜 | 아키텍처 유형 | 결제 네트워크 | 지정가 (Maker) | 시장가 (Taker) | 최근 30일 거래량 | 펀딩 주기 | 수수료 및 구조 비고 | 공식 문서 |
|---|---|---|---|---|---|---|---|---|
| **[Hyperliquid](https://app.hyperliquid.xyz)** | 앱체인 CLOB | Hyperliquid L1 (Arbitrum USDC) | `0.0150%` | `0.0450%` | **`$345.24B`** | 1h | Tier 0 기본(`$0` 가스); HIP-3 Growth Mode 테이커 약 `0.0045%–0.0090%` | [문서](https://hyperliquid.gitbook.io/hyperliquid-docs) |
| **[Lighter](https://app.lighter.xyz)** | ZK-Rollup CLOB | Ethereum ZK-Rollup (USDC) | `0.0000%` | `0.0000%` | **`$88.95B`** | 1h | Standard(`300ms` 테이커 지연, TWAP/RFQ `0.0100%`); Premium `0.0040%` / `0.0280%` | [문서](https://docs.lighter.xyz) |
| **[Variational (Omni)](https://omni.variational.io)** | RFQ 유동성 | Arbitrum One (USDC) | `0.0000%` | `0.0000%` | **`$67.44B`** | 자산별 주기 | 명시적 수수료 `0%` (양방향 OLP RFQ 스프레드에 체결 비용 반영) | [문서](https://docs.variational.io) |
| **[Aster](https://www.asterdex.com)** | 멀티체인 CLOB | BNB / ETH / ARB / SOL | `0.0000%` | `0.0400%` | **`$63.29B`** | 8h | Pro 모드 메이저(Group B 알트 `0%` / `0.1000%`; RWA `0%` / `0.0125%`) | [문서](https://docs.asterdex.com) |
| **[edgeX](https://pro.edgex.exchange)** | ZK-Rollup CLOB | Ethereum L2 ZK (StarkEx / EDGE) | `0.0120%` | `0.0380%` | **`$25.11B`** | 4h / 8h | 비-VIP 기본(`0.0120%–0.0150%` 메이커 / `0.0380%` 테이커; VIP 할인) | [문서](https://edgex-1.gitbook.io/edgex-documentation) |
| **[GRVT](https://grvt.io)** | ZK Validium CLOB | ZKsync Validium (Ethereum L2) | `-0.0001%` | `0.0450%` | **`$15.26B`** | 8h | Level 1부터 `0.01 bp` 메이커 리베이트 제공(최대 `-0.0030%` / `0.0240%`) | [문서](https://help.grvt.io) |
| **[GMX v2](https://app.gmx.io)** | 오라클 / 풀 | Arbitrum / Avalanche / Solana | `0.0400%` | `0.0600%` | **`$13.43B`** | 연속 + 차입 | 균형 개선 `0.0400%` / 불균형 심화 `0.0600%` 진입·청산 + 동적 가격 충격·차입비 | [문서](https://docs.gmx.io) |
| **[ApeX Protocol (Omni)](https://omni.apex.exchange)** | 모듈러 ZK CLOB | Arbitrum / BNB / ETH / Mantle | `0.0200%` | `0.0500%` | **`$12.02B`** | 1h / 8h | Omni 기본 오더북(`$0` 실행 가스; VIP 메이커 최대 `0%`) | [문서](https://apex-pro.gitbook.io) |
| **[Jupiter Perps](https://jup.ag/perps)** | 오라클 / 풀 | Solana (JLP 풀) | `0.0600%` | `0.0600%` | **`$11.91B`** | 1h 차입 | 진입·청산 고정 `0.0600%` + 동적 가격 충격 + 시간당 JLP 차입 수수료 | [문서](https://station.jup.ag/guides/perpetual-exchange/overview) |
| **[Extended](https://extended.exchange)** | ZK-Rollup CLOB | Starknet (USDC) | `0.0000%` | `0.0350%` | **`$4.05B`** | 1h | Tier 1 크립토(RWA 테이커 `0.0150%`; 높은 메이커 점유율 시 리베이트) | [문서](https://docs.extended.exchange) |
| **[Vest Exchange](https://trade.vestmarkets.com)** | ZK 리스크 엔진 | Arbitrum / Vest Rollup | `0.0000%` | `0.0100%` | **`$2.66B`** | 1h | `0%` 메이커 / `0.0100%` 기본 테이커(일부 미국 주가지수 `0.0025%`) | [문서](https://docs.vestmarkets.com) |
| **[Orderly Network](https://orderly.network)** | 헤드리스 공유 CLOB | Orderly Chain (EVM + Solana) | `0.0000%` | `0.0300%` | **`$1.23B`** | 8h | 프로토콜 기본 요율; 개별 브로커 프론트엔드가 리테일 수수료 설정(`0%–0.02%` / `0.03%–0.06%`) | [문서](https://orderly.network/docs) |
| **[dYdX v4](https://dydx.trade)** | 앱체인 CLOB | dYdX Chain (Cosmos USDC) | `0.0100%` | `0.0500%` | **`$1.01B`** | 1h | Tier 1 기본(상위 거래량 등급에서 최대 `-0.0110%` 메이커 리베이트) | [문서](https://docs.dydx.exchange) |
| **[Paradex](https://app.paradex.trade)** | ZK-Rollup CLOB | Starknet Appchain (USDC) | `0.0000%` | `0.0000%` | **`$147.3M`** | 연속 / 8h | 리테일 인터랙티브 `0%` / `0%`; Pro API `-0.0050%–0.0030%` / `0.0200%–0.0300%` | [문서](https://docs.paradex.trade) |
| **[Ostium](https://app.ostium.io)** | 오라클 / RWA 엔진 | Arbitrum One (USDC) | `0.0300%` | `0.0600%` | **`$137.5M`** | 연속 롤오버 | 자산군별 진입 `0.0300%–0.1000%`(청산 `$0`) + `$0.10` 오라클 비용 + 롤오버 | [문서](https://ostium-labs.gitbook.io/ostium-docs) |
| **[Drift Protocol](https://app.drift.trade)** | 하이브리드 CLOB + 풀 | Solana | `-0.0020%` | `0.0350%` | **`$11.6M`** | 1h | Tier 1 `-0.0020%` 메이커 리베이트 / 마켓 등급별 `0.0350%–0.1000%` 테이커 | [문서](https://docs.drift.trade) |

---

## 트레이딩 터미널 수익 유저 비율(%) 랭킹

데이터셋: [`data/terminal-profitability-ranking.json`](./data/terminal-profitability-ranking.json) · **출처**: [CoinMarketMan HyperTracker Builders](https://app.coinmarketman.com/hypertracker/builders) (`2026-12-09` 기준 최근 30일 온체인 스냅샷) · **표본 기준**: 최근 30일 활성 트레이더 `>= 150명` 이상 (소표본 통계 왜곡을 방지하기 위해 극소수 프라이빗/단일 고래 빌더 제외).

**온체인 데이터 핵심 인사이트:**
- **전문 스캘핑·페어 트레이딩·스마트머니 카피 터미널의 수익 유저 비율이 압도적으로 높음**: `MetaScalp`(`50%`), `Moonbot`(`44%`), `Hyperdash`(`37%`), `Entropy.io`(`30%`), `Pear Protocol`(`28%`), `Axiom`(`25%`), `Insilico Terminal`(`23%`) 등은 **`23%–50%`** 구간에 분포하며 빌더 마크업(`0.008%–0.060%`)도 상대적으로 낮습니다.
- **대중형 모바일 앱 및 지갑 내장 선물은 `9%–22%` 구간에 집중**: `fomo`(`22%`), `Phantom`(`22%`), `Trust Wallet`(`22%`), `MetaMask`(`22%`), `Rabby`(`21%`), `Liquid`(`20%`), `Invo`(`18%`), `Coinbase Wallet`(`17%`), `Dreamcash`(`10%`), `Based`(`9%`) 등은 리테일 고배율 회전율이 높고, 일부 지갑은 편도 `0.100%`(`10 bps`) 빌더 수수료가 순수익률을 직접 압박합니다.

| 순위 | 터미널 / 지갑 | 수익 유저 비율 (30d) | 30일 거래량 | 30일 활성 유저 | 빌더 수수료 | 태그 | HyperTracker 상세 |
|---:|---|---:|---:|---:|---:|---|---|
| **1** | **MetaScalp** | **`50%`** | `$365.87M` | `882` | `0.020%` | `Pro Terminal` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xa9ab442f9dfe752dc74b666c41e7a0498baf8687) |
| **2** | **Moonbot** | **`44%`** | `$509.58M` | `177` | `0.015%` | `Pro Terminal`, `Agent Trading` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xb84c7fb41ee7d8781e2b0d59eed2accd2ae99533) |
| **3** | **Hyperdash** | **`37%`** | `$3.62B` | `1,334` | `0.050%` | `Copy Trading`, `Pro Terminal` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xe966a12bf7b93838096e4519a684519ab22df618) |
| **4** | **Entropy.io** | **`30%`** | `$370.73M` | `5,556` | `0.008%` | `Pro Terminal` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xcd254d2a328f7f67c7c6fef930a4757516f7b601) |
| **5** | **Pear Protocol** | **`28%`** | `$53.27M` | `261` | `0.060%` | `Pro Terminal` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x3dca96c1facc33d41c71488662817c70a626ac9d) |
| **6** | **Axiom** | **`25%`** | `$731.99M` | `2,356` | `0.024%` | `Pro Terminal`, `Aggregator` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x1cc34f6af34653c515b47a83e1de70ba9b0cda1f) |
| **7** | **Tria** | **`25%`** | `$77.12M` | `385` | `0.050%` | `Mobile`, `Wallet Perps` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x9f83fe01f4a62d44e8ca471e2eeb42b5c05531d9) |
| **8** | **Insilico Terminal** | **`23%`** | `$2.51B` | `623` | `0.010%` | `Pro Terminal` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x2868fc0d9786a740b491577a43502259efa78a39) |
| **9** | **NEAR.com** | **`23%`** | `$160.91M` | `508` | `0.070%` | `Wallet Perps` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xf85a61857c0682b9b59d562310df106b4f785688) |
| **10** | **fomo** | **`22%`** | `$8.98B` | `30,945` | `0.050%` | `Mobile`, `Copy Trading` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x2a2b6b093a9813fbd8cddae800c3d17d46460d17) |
| **11** | **Phantom** | **`22%`** | `$3.66B` | `44,155` | `0.050%` | `Wallet Perps`, `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xb84168cf3be63c6b8dad05ff5d755e97432ff80b) |
| **12** | **Trust Wallet** | **`22%`** | `$3.36B` | `15,266` | `0.100%` | `Wallet Perps`, `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x5af1b5f44207784dcb850bbb4143c5dcd1885f71) |
| **13** | **MetaMask** | **`22%`** | `$1.74B` | `12,977` | `0.100%` | `Wallet Perps`, `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xe95a5e31904e005066614247d309e00d8ad753aa) |
| **14** | **Rabby Wallet** | **`21%`** | `$2.22B` | `6,413` | `0.040%` | `Wallet Perps` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xad9be64fd7a35d99a138b87cb212baefbcdcf045) |
| **15** | **OneKey** | **`21%`** | `$708.28M` | `912` | `0.080%` | `Wallet Perps`, `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x9b12e858da780a96876e3018780cf0d83359b0bb) |
| **16** | **Rainbow Wallet** | **`21%`** | `$105.01M` | `617` | `0.050%` | `Wallet Perps`, `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x60dc8e3dad2e4e0738e813b9cb09b9c00b5e0fc9) |
| **17** | **Liquid** | **`20%`** | `$1.54B` | `4,986` | `0.045%` | `Mobile`, `Aggregator` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x6d4e7f472e6a491b98cbeed327417e310ae8ce48) |
| **18** | **Bitget Wallet** | **`20%`** | `$587.56M` | `2,037` | `0.100%` | `Wallet Perps`, `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xdf39721d2c4fc0fedc92c68e3879ba594bb64750) |
| **19** | **Blockchain.com** | **`20%`** | `$243.58M` | `548` | `0.000%` | `Wallet Perps`, `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xdbc27ea7aa99274026404b2fa21114815d9997a6) |
| **20** | **Dexly** | **`20%`** | `$91.95M` | `182` | `0.050%` | `Pro Terminal` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x22047776933bc123d0602ed17aaf0d2f5647df0c) |
| **21** | **Legend** | **`19%`** | `$152.50M` | `3,487` | `0.050%` | `Mobile`, `Copy Trading` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x4e65de9ca0abe3d36f7e3d7a7ce9f0dbe406a412) |
| **22** | **Invo** | **`18%`** | `$1.32B` | `31,519` | `0.035%` | `Mobile`, `Copy Trading` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x557edb253b1d7ed5f15b248a5a3fd919fa5d3c81) |
| **23** | **Coinbase Wallet** | **`17%`** | `$572.37M` | `3,131` | `0.085%` | `Wallet Perps`, `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x5aafc1f252d544f744d17a4e734afd6efc47ede4) |
| **24** | **Mass** | **`11%`** | `$65.67M` | `266` | `0.055%` | `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0xf944069b489f1ebff4c3c6a6014d58cbef7c7009) |
| **25** | **Dreamcash** | **`10%`** | `$43.52M` | `1,032` | `0.045%` | `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x4950994884602d1b6c6d96e4fe30f58205c39395) |
| **26** | **Based (BasedApp)** | **`9%`** | `$150.45M` | `1,993` | `0.025%` | `Mobile` | [프로필](https://app.coinmarketman.com/hypertracker/builder/0x1924b8561eef20e70ede628a296175d358be80e5) |

---

## 레이어 2 — 트레이딩 터미널, 애그리게이터 & AI 에이전트 인터페이스 (34개)

데이터셋: [`data/terminals.json`](./data/terminals.json) · [한국어 웹 디렉토리](https://m1hawk.github.io/awesome-perp-dex/ko/#terminals)에서 태그별로 원클릭 필터링하거나 CLI(`node tools/compare-venues.mjs --layer 2 --tag "Agent Trading"`)로 조회할 수 있습니다.

**태그 분류**: `Mobile` (모바일) · `Copy Trading` (카피 트레이딩) · `Aggregator` (애그리게이터) · `Agent Trading` (AI 에이전트 트레이딩) · `Pro Terminal` (프로 터미널) · `Wallet Perps` (지갑 내장 선물) · `Telegram / Social` (텔레그램/소셜) · `Broker Frontend` (브로커 프론트엔드)

| 터미널 / 앱 | 태그 | 기반 유동성 | 핵심 포지셔닝 |
|---|---|---|---|
| **[fomo](https://fomo.family)** | `Mobile`, `Copy Trading` | Hyperliquid | 모바일 중심 리테일 무기한 선물 UX, 소셜 피드 및 트레이더 탐색 |
| **[Liquid](https://www.liquid.trade)** | `Mobile`, `Aggregator` | Hyperliquid | 크립토·HIP-3 미국 주식·원자재를 지원하는 자체 수탁 모바일/데스크톱 앱 |
| **[Based (BasedApp)](https://basedapp.io)** | `Mobile` | Hyperliquid | Visa 결제 카드 및 온·오프램프와 통합된 모바일 리테일 트레이딩 앱 |
| **[Invo](https://invoapp.com)** | `Mobile`, `Copy Trading` | Hyperliquid | HyperCore 기반 대규모 유저층의 모바일 소셜·카피 트레이딩 앱 |
| **[Dexari](https://dexari.com)** | `Mobile` | Hyperliquid | 네이티브 iOS/Android 자체 수탁 선물·현물 트레이딩 인터페이스 |
| **[Legend](https://legend.xyz)** | `Mobile`, `Copy Trading` | Hyperliquid | 친구와 함께 거래하는 소셜 중심 모바일 선물 트레이딩 앱 |
| **[Stack (Lootbase)](https://lootbase.com)** | `Mobile`, `Copy Trading` | Hyperliquid | 모바일 레버리지 선물·밈코인·카피 트레이딩 앱 |
| **[Mass](https://mass.money)** | `Mobile` | Hyperliquid | 온체인 크립토 및 주식 무기한 선물용 모바일 트레이딩 앱 |
| **[Dreamcash](https://dreamcash.xyz)** | `Mobile` | Hyperliquid | 컨슈머용 모바일 무기한 선물 프론트엔드 |
| **[Okto](https://okto.tech)** | `Mobile`, `Wallet Perps` | Hyperliquid | Hyperliquid 선물을 내장한 체인 추상화 모바일 DeFi 지갑 |
| **[Tria](https://app.tria.so)** | `Mobile`, `Wallet Perps` | Hyperliquid | 체인 추상화 네오파이낸스 지갑·카드·선물 트레이딩 터미널 |
| **[TabTrader](https://tabtrader.com)** | `Mobile`, `Pro Terminal` | Hyperliquid, dYdX, 다수 CEX | 멀티 거래소 차트·알림·주문 실행 모바일/웹 터미널 |
| **[Insilico Terminal](https://insilicoterminal.com)** | `Pro Terminal` | Hyperliquid, 다수 CEX/DEX | 단축키, 체이스(Chase), 분할(Scaled) 및 TWAP 주문을 지원하는 저지연 프로 워크스테이션 |
| **[MetaScalp](https://metascalp.io)** | `Pro Terminal` | Hyperliquid, 다수 CEX | DOM 호가창 스캘핑 및 클러스터 체결 테이프 특화 데스크톱 터미널 |
| **[Moonbot](https://moonbot.pro)** | `Pro Terminal`, `Agent Trading` | Hyperliquid, 다수 CEX | 틱 차트 기반 알고리즘·자동화 봇 실행 데스크톱 터미널 |
| **[Axiom](https://axiom.trade)** | `Pro Terminal`, `Aggregator` | Hyperliquid, Solana 현물 | Solana 현물 탐색과 Hyperliquid 선물을 결합한 고속 웹 실행 터미널 |
| **[Entropy.io](https://entropy.io)** | `Pro Terminal` | Hyperliquid | 초저가 빌더 마크업(`0.008%`)의 퀀트 성향 무기한 선물 인터페이스 |
| **[Pear Protocol](https://pear.garden)** | `Pro Terminal` | Hyperliquid, GMX, SYMMIO | 동시 롱/숏 페어 트레이딩(Pair Trading) 및 내러티브 바스켓 실행 터미널 |
| **[Tealstreet](https://tealstreet.io)** | `Pro Terminal` | Hyperliquid, dYdX, 다수 CEX | 커스텀 단축키 및 멀티 계정 선물 실행 워크스테이션 |
| **[Bullpen](https://bullpen.fi)** | `Pro Terminal`, `Mobile` | Hyperliquid, 온체인 현물 | 온체인 현물 탐색과 Hyperliquid 선물을 통합한 트레이딩 터미널 |
| **[Dexly](https://dexly.trade)** | `Pro Terminal` | Hyperliquid | HyperCore 기반 경량 고속 웹 실행 프론트엔드 |
| **[Hyperdash](https://hyperdash.com)** | `Copy Trading`, `Pro Terminal` | Hyperliquid | 코호트 PnL 분석, 스마트머니 추적 및 직접 카피 트레이딩 터미널 |
| **[Copin.io](https://app.copin.io)** | `Copy Trading`, `Aggregator` | Hyperliquid, GMX, dYdX, Kwenta | 크로스 DEX 온체인 트레이더 프로파일링 및 자동 카피 트레이딩 엔진 |
| **[PVP.trade](https://pvp.trade)** | `Telegram / Social`, `Copy Trading` | Hyperliquid | 텔레그램 그룹 채팅 기반 선물 트레이딩·역추종 봇 및 PnL 리더보드 |
| **[VOOI](https://vooi.io)** | `Aggregator` | Hyperliquid, Orderly, Ostium, GMX, KiloEx | 통합 잔고 라우팅을 제공하는 체인 추상화 무기한 선물 DEX 애그리게이터 |
| **[MUX Protocol](https://app.mux.network)** | `Aggregator` | MUX 풀, GMX, Gains Network | 최저 가격 충격 경로로 동적 라우팅하는 멀티체인 레버리지 애그리게이터 |
| **[LogX](https://app.logx.trade)** | `Aggregator`, `Broker Frontend` | Orderly Network, 크로스체인 유동성 | 옴니체인 무기한 선물 라우터 및 리테일 파생상품 프론트엔드 |
| **[WOOFi Pro](https://pro.woo.org)** | `Broker Frontend`, `Mobile` | Orderly Network | Orderly 옴니체인 CLOB 기반 CEX급 오더북 대표 브로커 |
| **[Raydium Perps](https://perp.raydium.io)** | `Broker Frontend` | Orderly Network | Orderly 공유 오더북으로 결제되는 Solana 네이티브 선물 프론트엔드 |
| **[HeyAnon](https://heyanon.ai)** | `Agent Trading` | Hyperliquid, GMX, 멀티체인 DeFi | 자연어 명령을 안전 가드레일과 함께 온체인 선물 주문으로 변환하는 AI·MCP 실행 레이어 |
| **[Almanak](https://almanak.co)** | `Agent Trading` | Hyperliquid, EVM DeFi | 비수탁 HyperCore 전략을 지원하는 인텐트 기반 자율 금융 에이전트 프레임워크 |
| **[Cod3x](https://cod3x.org)** | `Agent Trading`, `Pro Terminal` | Hyperliquid, 멀티체인 선물 | 자동화 퀀트 전략 구축·배포를 위한 이벤트 기반 에이전틱 트레이딩 터미널 |
| **[Giza](https://gizatech.xyz)** | `Agent Trading` | Hyperliquid, EVM DeFi | 비수탁 세션 키(Session Key)를 통해 검증 가능한 자율 DeFi 전략을 실행하는 에이전트 |
| **[Phantom / Rabby / MetaMask / Trust 지갑 선물](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)** | `Wallet Perps`, `Mobile` | Hyperliquid | 주요 지갑 내장 선물 탭 (Rabby `0.04%`, Phantom `0.05%`, OneKey `0.08%`, Coinbase `0.085%`, MetaMask·Trust `0.10%`) |

> [`tools/check-builder-fee.mjs`](./tools/check-builder-fee.mjs)를 실행하면 특정 지갑의 실시간 적용 수수료(`userFees`)와 승인된 `maxBuilderFee` 상한을 즉시 조회할 수 있습니다.

---

## 24/7 온체인 미국 주식, 원자재 및 Pre-IPO 무기한 선물 (RWA)

온체인 무기한 선물은 이제 미국 주식, 주가지수, 원자재, 외환(FX), Pre-IPO 기업가치까지 24시간 거래를 지원합니다:

- **Hyperliquid HIP-3 빌더 배포 무기한 선물** — **`xyz` (XYZ)** (`xyz:NVDA`, `xyz:MU`, `xyz:SP500`, `xyz:GOLD` 등 150+ USDC 결제 주식/지수/원자재/FX), **`flx` (Felix Exchange)** (주식 및 원자재), **`vntl` (Ventuals)** (`vntl:SPACEX`, `vntl:OPENAI`, `vntl:ANTHROPIC` 등 Pre-IPO 마켓). `npm run stocks`로 실시간 전체 종목을 스캔할 수 있습니다.
- **[Ostium](https://app.ostium.io)** — Arbitrum 기반 외환·금·원유·지수·미국 주식 특화 RWA 무기한 선물 엔진.
- **[Vest Exchange](https://trade.vestmarkets.com)** — ZK 리스크 증명 기반 24/7 미국 주식·크립토 무기한 선물 (`0%` 메이커 / `0.01%` 테이커).
- **[Aster](https://www.asterdex.com)** & **[Extended](https://extended.exchange)** — 저수수료 RWA 무기한 선물 전용 요율 제공 (각각 테이커 `0.0125%`, `0.0150%`).
- **[Lighter](https://app.lighter.xyz)** — 이더리움 ZK-Rollup 기반 주요 주식·지수·FX 무기한 선물.

계약 스펙 참고: [HIP-3 주식 무기한 선물 & Growth Mode 가이드](https://perpstarter.com/markets/stocks) · [xyz:MU (마이크론) 계약 스펙 분석](https://perpstarter.com/markets/mu)

---

## 오픈소스 Zero-Key 마켓 데이터 CLI 툴킷 (`tools/`)

외부 패키지 의존성 제로 — **Node.js `>=18`**만 있으면 API 키 없이 공개 실시간 API를 즉시 조회합니다:

```bash
git clone https://github.com/m1hawk/awesome-perp-dex.git
cd awesome-perp-dex

# 1. 실시간 거래량, 미결제약정(OI) 및 극단적 연환산 펀딩비 스캔
npm run markets

# 2. 실시간 L2 호가창 VWAP 슬리피지, Tier 0 수수료 및 0% 수수료 손익분기 계산
node tools/check-slippage.mjs BTC 50000
node tools/check-slippage.mjs xyz:MU 10000

# 3. 실시간 HIP-3 온체인 주식·원자재·Pre-IPO 계약 전체 스캔 (--csv / --json 지원)
node tools/scan-rwa-stocks.mjs --limit 25

# 4. 특정 지갑의 Hyperliquid 실효 수수료 및 승인된 Builder Fee 상한 감사
node tools/check-builder-fee.mjs 0xYourWalletAddress 0xBuilderAddress

# 5. 레이어 1 수수료/30일 거래량 및 레이어 2 터미널(태그 필터 포함) 매트릭스 출력
npm run venues
node tools/compare-venues.mjs --layer 2 --tag "Agent Trading"

# 6. 최근 30일 수익 유저 비율(%) 기준 트레이딩 터미널 랭킹 출력
npm run ranking
```

---

## 서드파티 애널리틱스, 익스플로러 및 리서치 대시보드

### 크로스 거래소 파생상품, 거래량 및 빌더 분석
- **[CoinMarketMan HyperTracker](https://app.coinmarketman.com/hypertracker/builders)** — Hyperliquid 빌더 코드별 매출, 30일 거래량, 활성 유저 및 터미널별 수익 유저 비율(%) 실시간 추적.
- **[DefiLlama Perps](https://defillama.com/perps)** — 200+ 무기한 선물 DEX의 24h/7d/30d 거래량, 미결제약정, 프로토콜·빌더 수수료 수익 집계.
- **[CoinGlass](https://www.coinglass.com/)** — 통합 선물 미결제약정, 거래소별 펀딩비 히트맵, 청산 클러스터 및 CEX vs DEX 비교.
- **[Coinalyze](https://coinalyze.net/)** — 통합 OI, 누적 거래량 델타(CVD), 청산 및 과거 펀딩비 차트.
- **[Velo Data](https://velo.xyz/)** — CEX 및 주요 Perp DEX의 펀딩비 연환산 커브, 베이시스, OI 파생상품 터미널.
- **[Laevitas](https://app.laevitas.ch/)** — 무기한 선물 펀딩 스프레드 및 옵션 변동성 곡면 퀀트 애널리틱스.
- **[Token Terminal](https://tokenterminal.com/)** — DeFi 파생상품 프로토콜의 표준화된 재무·수수료 매출·밸류에이션 지표.
- **[Dune Analytics](https://dune.com/)** — Perp DEX 점유율, 브릿지 유입, 활성 지갑 리텐션 커뮤니티 SQL 대시보드.

### 온체인 오더북 트래커 및 블록 익스플로러
- **[Hyperdash](https://hyperdash.com/)** — Hyperliquid 트레이더 PnL 코호트, 스마트머니 포지션 및 청산 히트맵.
- **[ASXN Data (Hyperscreener)](https://data.asxn.xyz/dashboard/hyperliquid-ecosystem)** — HyperCore 거래량, HIP-3 마켓, 빌더 코드 수익 및 스테이킹 매크로 대시보드.
- **[HypurrScan](https://hypurrscan.io/)** — HyperCore L1 블록, 트랜잭션, TWAP 주문, 더치 옥션 네이티브 익스플로러.
- **[Purrsec](https://purrsec.com/)** — HyperEVM 및 HyperCore 블록·컨트랙트 익스플로러.

### 수수료 검증, 펀딩비 공식 및 프로토콜 벤치마크
- **[PerpStarter](https://perpstarter.com/)** — 공식 출처 기반 메이커/테이커 수수료표, 연환산 펀딩비 공식, HIP-3 주식 계약 스펙 및 100점 평가 비교.

---

## 공식 SDK 및 퍼블릭 마켓 데이터 API

- **[hyperliquid-python-sdk](https://github.com/hyperliquid-dex/hyperliquid-python-sdk)** — Hyperliquid 공식 Python 트레이딩 및 `/info` 조회 SDK.
- **[hyperliquid-rust-sdk](https://github.com/hyperliquid-dex/hyperliquid-rust-sdk)** — 저지연 실행용 공식 Rust SDK.
- **[nktkas/hyperliquid](https://github.com/nktkas/hyperliquid)** — REST와 WebSocket을 완비한 대표 커뮤니티 TypeScript SDK.
- **[Lighter API & 개발자 문서](https://docs.lighter.xyz/developers)** — WASM 서명기, TypeScript SDK, REST/WebSocket 피드 및 계정 등급 엔드포인트.
- **[Orderly Network SDKs](https://orderly.network/docs)** — React Hooks, TypeScript/Python 커넥터 및 옴니체인 CLOB API.
- **[dYdX v4 Clients](https://docs.dydx.exchange)** — dYdX 코스모스 체인용 Python, TypeScript, Rust 클라이언트.
- **[Drift Protocol SDK](https://docs.drift.trade)** — Solana DLOB/JIT 체결용 TypeScript 및 Python SDK.
- **[GMX Synthetics 컨트랙트 & SDK](https://docs.gmx.io)** — Arbitrum/Avalanche GMX v2 스마트 컨트랙트 및 Subsquid/Subgraph 피드.

---

## 공식 문서, 수수료 검증 및 체결 비용 참고 자료

- [Hyperliquid 공식 수수료 및 등급 문서](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)
- [Hyperliquid 공식 Builder Codes 명세](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/builder-codes)
- [Lighter 공식 거래 수수료 및 계정 유형](https://docs.lighter.xyz/trading/trading-fees)
- [Lighter 공식 레퍼럴 프로그램 규정](https://docs.lighter.xyz/programs/referral-program)
- [Hyperliquid 7단계 수수료표 & 0.5 BTC 24시간 실비용 계산](https://perpstarter.com/dex/hyperliquid/fees)
- [Hyperliquid vs. Lighter: 0% Standard vs 호가 깊이 및 300ms 지연 비교](https://perpstarter.com/compare/hyperliquid-vs-lighter)
- [Perp DEX 검증 및 100점 평가 방법론](https://perpstarter.com/methodology)
- [Hyperliquid 모바일 PWA 설정 및 가짜 앱 판별 가이드](https://perpstarter.com/dex/hyperliquid/app)
- [Hyperliquid 미국 및 지역별 이용 가능성 참고](https://perpstarter.com/dex/hyperliquid/us-availability)

---

## 기여하기

PR을 열기 전 [`CONTRIBUTING.md`](./CONTRIBUTING.md)를 확인해 주세요. 신규 프로젝트 등록 시 **레이어 1 원천 유동성**과 **레이어 2 트레이딩 터미널** 구분, 정확한 수수료/태그 메타데이터, 그리고 레퍼럴이 없는 공식 URL만 허용됩니다.

## 라이선스

[MIT](./LICENSE) — 본 저장소의 데이터와 스크립트는 정보 제공 및 리서치 목적이며 투자 조언이 아닙니다.
