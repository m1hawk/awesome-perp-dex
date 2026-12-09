#!/usr/bin/env node
/**
 * scan-rwa-stocks.mjs
 * Scans live 24/7 on-chain stock, index, commodity, FX, and pre-IPO perpetuals deployed via HIP-3
 * across Hyperliquid builder-deployed perp DEXs (e.g., xyz, flx, vntl).
 *
 * Usage:
 *   node tools/scan-rwa-stocks.mjs
 *   node tools/scan-rwa-stocks.mjs --limit 25
 *   node tools/scan-rwa-stocks.mjs --dex xyz
 *   node tools/scan-rwa-stocks.mjs --csv /tmp/hip3-stocks.csv
 *   node tools/scan-rwa-stocks.mjs --json
 */

import { writeFileSync } from 'node:fs';

const API_URL = 'https://api.hyperliquid.xyz/info';

function parseArgs(argv) {
  let limit = 20;
  let dexFilter = null;
  let csvPath = null;
  let asJson = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--limit' && argv[i + 1]) {
      limit = Math.max(1, Number(argv[i + 1]) || 20);
      i++;
    } else if (argv[i] === '--dex' && argv[i + 1]) {
      dexFilter = argv[i + 1].toLowerCase();
      i++;
    } else if (argv[i] === '--csv' && argv[i + 1]) {
      csvPath = argv[i + 1];
      i++;
    } else if (argv[i] === '--json') {
      asJson = true;
    }
  }
  return { limit, dexFilter, csvPath, asJson };
}

async function postInfo(payload) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function fmtUsd(n) {
  if (!Number.isFinite(n)) return '-';
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}

async function main() {
  const { limit, dexFilter, csvPath, asJson } = parseArgs(process.argv.slice(2));
  const rawDexs = await postInfo({ type: 'perpDexs' });
  const deployers = rawDexs
    .filter((d) => d && d.name)
    .filter((d) => !dexFilter || d.name.toLowerCase() === dexFilter);

  const allMarkets = [];
  for (const dep of deployers) {
    try {
      const [meta, ctxs] = await postInfo({ type: 'metaAndAssetCtxs', dex: dep.name });
      if (!meta?.universe) continue;
      meta.universe.forEach((u, idx) => {
        const c = ctxs[idx] || {};
        const markPx = Number(c.markPx || 0);
        const dayNtlVlm = Number(c.dayNtlVlm || 0);
        const oiUsd = Number(c.openInterest || 0) * markPx;
        const fundingHourly = Number(c.funding || 0);
        allMarkets.push({
          ticker: u.name,
          deployer: dep.name,
          deployerName: dep.fullName || dep.name,
          markPx,
          dayNtlVlm,
          oiUsd,
          maxLeverage: u.maxLeverage,
          growthMode: u.growthMode === 'enabled',
          fundingApr: fundingHourly * 24 * 365,
        });
      });
    } catch {
      // Skip inactive or non-responsive deployer
    }
  }

  allMarkets.sort((a, b) => b.dayNtlVlm - a.dayNtlVlm);

  if (csvPath) {
    const header = 'ticker,deployer,markPx,dayNtlVlmUsd,oiUsd,maxLeverage,growthMode,fundingAprPct';
    const rows = allMarkets.map((m) =>
      [
        m.ticker,
        m.deployer,
        m.markPx,
        m.dayNtlVlm.toFixed(2),
        m.oiUsd.toFixed(2),
        m.maxLeverage,
        m.growthMode,
        (m.fundingApr * 100).toFixed(2),
      ].join(',')
    );
    writeFileSync(csvPath, [header, ...rows].join('\n') + '\n', 'utf8');
    console.log(`Exported ${allMarkets.length} HIP-3 markets to ${csvPath}`);
  }

  if (asJson) {
    console.log(
      JSON.stringify(
        {
          timestamp: new Date().toISOString(),
          deployers: deployers.map((d) => ({ name: d.name, fullName: d.fullName })),
          totalMarkets: allMarkets.length,
          markets: allMarkets.slice(0, limit),
        },
        null,
        2
      )
    );
    return;
  }

  const totalVol = allMarkets.reduce((s, m) => s + m.dayNtlVlm, 0);
  const totalOi = allMarkets.reduce((s, m) => s + m.oiUsd, 0);

  console.log(`\nLive HIP-3 On-Chain Stock, Commodity & Pre-IPO Perps (${new Date().toISOString()})`);
  console.log(
    `Deployers scanned: ${deployers.map((d) => `${d.name} (${d.fullName || d.name})`).join(', ')}`
  );
  console.log(
    `Total Contracts: ${allMarkets.length} | Combined 24h Vol: ${fmtUsd(totalVol)} | Combined OI: ${fmtUsd(totalOi)}\n`
  );

  console.table(
    allMarkets.slice(0, limit).map((m) => ({
      Ticker: m.ticker,
      Deployer: m.deployer,
      Mark: m.markPx >= 1 ? `$${m.markPx.toFixed(2)}` : `$${m.markPx.toFixed(4)}`,
      '24h Vol': fmtUsd(m.dayNtlVlm),
      'Open Interest': fmtUsd(m.oiUsd),
      'Max Lev': `${m.maxLeverage}x`,
      'Growth Mode': m.growthMode ? 'Yes (>=90% off)' : 'Standard',
      'Funding APR': `${m.fundingApr >= 0 ? '+' : ''}${(m.fundingApr * 100).toFixed(2)}%`,
    }))
  );
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
