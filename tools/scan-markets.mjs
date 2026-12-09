#!/usr/bin/env node
/**
 * scan-markets.mjs
 * Fetches live perpetual futures volume, open interest, and annualized hourly funding APR
 * from Hyperliquid's public /info endpoint (zero API key, zero dependencies).
 *
 * Usage:
 *   node tools/scan-markets.mjs
 *   node tools/scan-markets.mjs --limit 20
 *   node tools/scan-markets.mjs --json
 */

const API_URL = 'https://api.hyperliquid.xyz/info';

function parseArgs(argv) {
  let limit = 15;
  let asJson = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--limit' && argv[i + 1]) {
      limit = Math.max(1, Number(argv[i + 1]) || 15);
      i++;
    } else if (argv[i] === '--json') {
      asJson = true;
    }
  }
  return { limit, asJson };
}

function fmtUsd(n) {
  if (!Number.isFinite(n)) return '-';
  if (Math.abs(n) >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (Math.abs(n) >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (Math.abs(n) >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  return `$${n.toFixed(2)}`;
}

function fmtPrice(p) {
  if (!Number.isFinite(p) || p === 0) return '-';
  if (p >= 1000) return `$${p.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;
  if (p >= 1) return `$${p.toFixed(4)}`;
  return `$${p.toFixed(6)}`;
}

function fmtPct(dec, digits = 4) {
  if (!Number.isFinite(dec)) return '-';
  const pct = dec * 100;
  return `${pct >= 0 ? '+' : ''}${pct.toFixed(digits)}%`;
}

async function main() {
  const { limit, asJson } = parseArgs(process.argv.slice(2));
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'metaAndAssetCtxs' }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${API_URL}`);
  const [meta, ctxs] = await res.json();

  const markets = meta.universe
    .map((u, idx) => {
      const c = ctxs[idx] || {};
      const markPx = Number(c.markPx || 0);
      const dayNtlVlm = Number(c.dayNtlVlm || 0);
      const oiUsd = Number(c.openInterest || 0) * markPx;
      const fundingHourly = Number(c.funding || 0);
      const fundingApr = fundingHourly * 24 * 365;
      return {
        coin: u.name,
        maxLeverage: u.maxLeverage,
        markPx,
        dayNtlVlm,
        oiUsd,
        fundingHourly,
        fundingApr,
      };
    })
    .filter((m) => m.markPx > 0);

  const byVolume = [...markets].sort((a, b) => b.dayNtlVlm - a.dayNtlVlm);
  const liquid = markets.filter((m) => m.oiUsd >= 1_000_000);
  const topPosFunding = [...liquid].sort((a, b) => b.fundingApr - a.fundingApr).slice(0, 5);
  const topNegFunding = [...liquid].sort((a, b) => a.fundingApr - b.fundingApr).slice(0, 5);

  const totalVol = markets.reduce((s, m) => s + m.dayNtlVlm, 0);
  const totalOi = markets.reduce((s, m) => s + m.oiUsd, 0);

  if (asJson) {
    console.log(
      JSON.stringify(
        {
          timestamp: new Date().toISOString(),
          source: API_URL,
          activeMarkets: markets.length,
          total24hVolumeUsd: totalVol,
          totalOpenInterestUsd: totalOi,
          topByVolume: byVolume.slice(0, limit),
          highestFundingApr: topPosFunding,
          lowestFundingApr: topNegFunding,
        },
        null,
        2
      )
    );
    return;
  }

  console.log(`\nHyperCore Live Perp Scanner (${new Date().toISOString()})`);
  console.log(
    `Active markets: ${markets.length} | Total 24h Vol: ${fmtUsd(totalVol)} | Total OI: ${fmtUsd(totalOi)}\n`
  );

  console.log(`Top ${limit} Markets by 24h Notional Volume:`);
  console.table(
    byVolume.slice(0, limit).map((m) => ({
      Coin: m.coin,
      Mark: fmtPrice(m.markPx),
      '24h Vol': fmtUsd(m.dayNtlVlm),
      'Open Interest': fmtUsd(m.oiUsd),
      'Max Lev': `${m.maxLeverage}x`,
      '1h Funding': fmtPct(m.fundingHourly, 4),
      'Ann. APR': fmtPct(m.fundingApr, 2),
    }))
  );

  console.log('Funding Rate Extremes (Markets with >= $1M OI):');
  console.table(
    [...topPosFunding, ...topNegFunding].map((m) => ({
      Side: m.fundingApr >= 0 ? 'Longs Pay' : 'Shorts Pay',
      Coin: m.coin,
      'Open Interest': fmtUsd(m.oiUsd),
      '1h Funding': fmtPct(m.fundingHourly, 4),
      'Ann. APR': fmtPct(m.fundingApr, 2),
    }))
  );
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
