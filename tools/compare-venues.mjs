#!/usr/bin/env node
/**
 * compare-venues.mjs
 * Prints side-by-side tables for:
 *   1. Perp DEX Protocols (maker/taker fees + 30d volume)
 *   2. Trading Terminals, Apps & Wallets (tags + routed DEX; supports --tag)
 *   3. Terminal Win-Rate Ranking (30d Profitable Traders % from CoinMarketMan HyperTracker)
 *
 * Usage:
 *   node tools/compare-venues.mjs
 *   node tools/compare-venues.mjs --venues          # alias: --layer 1
 *   node tools/compare-venues.mjs --terminals       # alias: --layer 2
 *   node tools/compare-venues.mjs --terminals --tag "Agent Trading"
 *   node tools/compare-venues.mjs --ranking
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const venuesData = JSON.parse(readFileSync(join(__dirname, '../data/venues.json'), 'utf8'));
const terminalsData = JSON.parse(readFileSync(join(__dirname, '../data/terminals.json'), 'utf8'));
const rankingData = JSON.parse(
  readFileSync(join(__dirname, '../data/terminal-profitability-ranking.json'), 'utf8')
);

const args = process.argv.slice(2);
const layerArgIdx = args.indexOf('--layer');
const layerFilter = layerArgIdx >= 0 ? args[layerArgIdx + 1] : null;
const tagArgIdx = args.indexOf('--tag');
const tagFilter = tagArgIdx >= 0 ? args[tagArgIdx + 1] : null;

const wantVenues = args.includes('--venues') || layerFilter === '1';
const wantTerminals = args.includes('--terminals') || layerFilter === '2' || Boolean(tagFilter);
const wantRanking = args.includes('--ranking');
const showAll = !wantVenues && !wantTerminals && !wantRanking;

if (showAll || wantVenues) {
  console.log(`\n=== ${venuesData.layer} (as of ${venuesData.asOf}) ===`);
  console.log(`Volume: ${venuesData.volumeSource}`);
  console.table(
    venuesData.venues.map((v) => ({
      DEX: v.name,
      Model: v.subCategory,
      Maker: v.makerFee,
      Taker: v.takerFee,
      '30d Volume': v.volume30dDisplay,
      Funding: v.fundingInterval,
    }))
  );
}

if (showAll || wantTerminals) {
  let list = terminalsData.terminals;
  if (tagFilter) {
    const needle = tagFilter.toLowerCase();
    list = list.filter((t) =>
      t.tags.some((tag) => tag.toLowerCase() === needle || tag.toLowerCase().includes(needle))
    );
  }
  const suffix = tagFilter ? ` | Filter: "${tagFilter}" (${list.length} matched)` : ` (${list.length} apps)`;
  console.log(`\n=== ${terminalsData.layer} (as of ${terminalsData.asOf})${suffix} ===`);
  console.table(
    list.map((t) => ({
      App: t.name,
      Tags: t.tags.join(', '),
      'Routes To': t.underlyingLiquidity.join(', '),
      'Extra Fee': t.builderFee,
    }))
  );
}

if (showAll || wantRanking) {
  console.log(`\n=== ${rankingData.title} (as of ${rankingData.asOf}) ===`);
  console.log(`Source: ${rankingData.source} | Filter: >=${rankingData.minUsers30dFilter} active 30d traders`);
  console.table(
    rankingData.rankings.map((r) => ({
      Rank: `#${r.rank}`,
      'Terminal / Wallet': r.name,
      'Profitable (30d)': `${r.profitableUsersPct}%`,
      '30d Volume': r.volume30dDisplay,
      '30d Traders': r.users30d.toLocaleString('en-US'),
      'Extra Fee': r.builderFeePct,
      Tags: r.tags.join(', '),
    }))
  );
}
