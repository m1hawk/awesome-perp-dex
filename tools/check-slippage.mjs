#!/usr/bin/env node
/**
 * check-slippage.mjs
 * Walks live L2 order-book depth (l2Book) on Hyperliquid (core perps or HIP-3 tickers like xyz:MU)
 * to calculate actual VWAP slippage in bps, Tier 0 fees, 24h funding, and 0%-fee break-even threshold.
 *
 * Usage:
 *   node tools/check-slippage.mjs BTC 50000
 *   node tools/check-slippage.mjs ETH 100000
 *   node tools/check-slippage.mjs xyz:MU 10000
 */

const API_URL = 'https://api.hyperliquid.xyz/info';

async function postInfo(payload) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function walkBook(levels, notionalUsd) {
  let remainingUsd = notionalUsd;
  let filledBase = 0;
  let filledUsd = 0;

  for (const lvl of levels) {
    const px = Number(lvl.px);
    const sz = Number(lvl.sz);
    const lvlUsd = px * sz;
    if (lvlUsd >= remainingUsd) {
      filledBase += remainingUsd / px;
      filledUsd += remainingUsd;
      remainingUsd = 0;
      break;
    } else {
      filledBase += sz;
      filledUsd += lvlUsd;
      remainingUsd -= lvlUsd;
    }
  }

  return {
    fullyFilled: remainingUsd <= 1e-6,
    unfilledUsd: remainingUsd,
    vwap: filledBase > 0 ? filledUsd / filledBase : null,
    filledUsd,
  };
}

async function main() {
  const coinArg = process.argv[2] || 'BTC';
  const notionalUsd = Number(process.argv[3] || 50000);
  if (!Number.isFinite(notionalUsd) || notionalUsd <= 0) {
    throw new Error('Notional USD must be a positive number.');
  }

  const isHip3 = coinArg.includes(':');
  const dex = isHip3 ? coinArg.split(':')[0] : undefined;

  const [book, metaAndCtx] = await Promise.all([
    postInfo({ type: 'l2Book', coin: coinArg }),
    postInfo(dex ? { type: 'metaAndAssetCtxs', dex } : { type: 'metaAndAssetCtxs' }),
  ]);

  if (!book || !book.levels || !book.levels[0]?.length || !book.levels[1]?.length) {
    throw new Error(`No live L2 order-book levels returned for "${coinArg}".`);
  }

  const bids = book.levels[0];
  const asks = book.levels[1];
  const bestBid = Number(bids[0].px);
  const bestAsk = Number(asks[0].px);
  const mid = (bestBid + bestAsk) / 2;
  const spreadBps = ((bestAsk - bestBid) / mid) * 10000;

  const buyFill = walkBook(asks, notionalUsd);
  const sellFill = walkBook(bids, notionalUsd);

  const buySlipBps = buyFill.vwap ? ((buyFill.vwap - mid) / mid) * 10000 : null;
  const sellSlipBps = sellFill.vwap ? ((mid - sellFill.vwap) / mid) * 10000 : null;

  const [meta, ctxs] = metaAndCtx;
  const idx = meta.universe.findIndex((u) => u.name.toLowerCase() === coinArg.toLowerCase());
  const assetMeta = idx >= 0 ? meta.universe[idx] : {};
  const assetCtx = idx >= 0 ? ctxs[idx] : {};

  const growthMode = assetMeta.growthMode === 'enabled';
  const hourlyFunding = Number(assetCtx.funding || 0);
  const funding24hUsd = notionalUsd * hourlyFunding * 24;

  // Tier 0 base taker: 0.045% standard, ~0.0045%-0.009% when HIP-3 Growth Mode cuts protocol fee >=90%
  const takerRate = growthMode ? 0.00009 : 0.00045;
  const makerRate = growthMode ? 0.00003 : 0.00015;
  const roundTripTakerFeeUsd = notionalUsd * takerRate * 2;
  const roundTripMakerFeeUsd = notionalUsd * makerRate * 2;
  const roundTripSlipUsd =
    buySlipBps !== null && sellSlipBps !== null
      ? notionalUsd * ((buySlipBps + sellSlipBps) / 10000)
      : null;

  console.log(`\nLive L2 Execution & Cost Breakdown — ${coinArg} ($${notionalUsd.toLocaleString('en-US')} Notional)`);
  console.log(`Timestamp: ${new Date().toISOString()} | Fee Mode: ${growthMode ? 'HIP-3 Growth Mode (~0.009% upper base taker est.)' : 'Standard Tier 0 (0.045% taker / 0.015% maker)'}`);
  console.log(`Best Bid: $${bestBid} | Best Ask: $${bestAsk} | Mid: $${mid.toFixed(4)} | Top Spread: ${spreadBps.toFixed(2)} bps\n`);

  console.table([
    {
      Side: 'Market Buy (Ask Book)',
      VWAP: buyFill.vwap ? `$${buyFill.vwap.toFixed(4)}` : '-',
      'Impact vs Mid': buySlipBps !== null ? `${buySlipBps.toFixed(2)} bps` : '-',
      'Impact ($)': buySlipBps !== null ? `$${((notionalUsd * buySlipBps) / 10000).toFixed(2)}` : '-',
      'Depth Status': buyFill.fullyFilled ? 'Filled within top levels' : `Partial ($${buyFill.unfilledUsd.toFixed(0)} beyond book snapshot)`,
    },
    {
      Side: 'Market Sell (Bid Book)',
      VWAP: sellFill.vwap ? `$${sellFill.vwap.toFixed(4)}` : '-',
      'Impact vs Mid': sellSlipBps !== null ? `${sellSlipBps.toFixed(2)} bps` : '-',
      'Impact ($)': sellSlipBps !== null ? `$${((notionalUsd * sellSlipBps) / 10000).toFixed(2)}` : '-',
      'Depth Status': sellFill.fullyFilled ? 'Filled within top levels' : `Partial ($${sellFill.unfilledUsd.toFixed(0)} beyond book snapshot)`,
    },
  ]);

  console.log('Estimated 24h Round-Trip Cost Summary (Long Position):');
  console.log(`  • Round-trip Taker Fee (Tier 0 base): $${roundTripTakerFeeUsd.toFixed(2)} (${(takerRate * 10000).toFixed(2)} bps/leg)`);
  console.log(`  • Round-trip Maker Fee (Tier 0 base): $${roundTripMakerFeeUsd.toFixed(2)} (${(makerRate * 10000).toFixed(2)} bps/leg)`);
  if (roundTripSlipUsd !== null) {
    console.log(`  • Observed L2 Market-Order Slippage : $${roundTripSlipUsd.toFixed(2)} (${(buySlipBps + sellSlipBps).toFixed(2)} bps round-trip)`);
  }
  console.log(
    `  • 24h Funding at current 1h rate    : ${funding24hUsd >= 0 ? '+' : ''}$${funding24hUsd.toFixed(2)} (${(hourlyFunding * 100).toFixed(5)}%/hr = ${(hourlyFunding * 24 * 365 * 100).toFixed(2)}% APR)`
  );
  console.log(
    `  • Break-even vs. 0%-fee venue       : A 0%-fee venue must avoid >${(takerRate * 10000).toFixed(2)} bps extra spread/slippage per leg to beat Tier 0 taker.`
  );
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
