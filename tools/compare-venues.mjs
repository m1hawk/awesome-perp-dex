#!/usr/bin/env node
/**
 * compare-venues.mjs
 * Prints structured side-by-side matrices for:
 *   1. Layer 1 Primary Liquidity Venues (exact Maker/Taker fees + 30d Trading Volume)
 *   2. Layer 2 Trading Terminals (structured tags + underlying liquidity; supports --tag)
 *   3. Trading Terminal Ranking by 30d Profitable Users % (CoinMarketMan HyperTracker)
 *
 * Usage:
 *   node tools/compare-venues.mjs
 *   node tools/compare-venues.mjs --layer 1
 *   node tools/compare-venues.mjs --layer 2
 *   node tools/compare-venues.mjs --layer 2 --tag "Agent Trading"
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
const rankingOnly = args.includes('--ranking');

const showAll = !layerFilter && !rankingOnly && !tagFilter;

if (showAll || layerFilter === '1') {
  console.log(`\n=== ${venuesData.layer} (as of ${venuesData.asOf}) ===`);
  console.log(`Volume Source: ${venuesData.volumeSource}`);
  console.table(
    venuesData.venues.map((v) => ({
      Venue: v.name,
      Type: v.subCategory,
      'Maker Fee': v.makerFee,
      'Taker Fee': v.takerFee,
      '30d Volume': v.volume30dDisplay,
      Funding: v.fundingInterval,
    }))
  );
}

if (showAll || layerFilter === '2' || tagFilter) {
  let list = terminalsData.terminals;
  if (tagFilter) {
    const needle = tagFilter.toLowerCase();
    list = list.filter((t) =>
      t.tags.some((tag) => tag.toLowerCase() === needle || tag.toLowerCase().includes(needle))
    );
  }
  const suffix = tagFilter ? ` | Filter: "${tagFilter}" (${list.length} matched)` : ` (${list.length} terminals)`;
  console.log(`\n=== ${terminalsData.layer} (as of ${terminalsData.asOf})${suffix} ===`);
  console.table(
    list.map((t) => ({
      Terminal: t.name,
      Tags: t.tags.join(', '),
      'Underlying Liquidity': t.underlyingLiquidity.join(', '),
      'Builder Fee': t.builderFee,
    }))
  );
}

if (showAll || rankingOnly) {
  console.log(`\n=== ${rankingData.title} (as of ${rankingData.asOf}) ===`);
  console.log(`Source: ${rankingData.source} | Filter: >=${rankingData.minUsers30dFilter} active 30d users`);
  console.table(
    rankingData.rankings.map((r) => ({
      Rank: `#${r.rank}`,
      Terminal: r.name,
      'Profitable Users': `${r.profitableUsersPct}%`,
      '30d Volume': r.volume30dDisplay,
      '30d Users': r.users30d.toLocaleString('en-US'),
      'Builder Fee': r.builderFeePct,
      Tags: r.tags.join(', '),
    }))
  );
}
