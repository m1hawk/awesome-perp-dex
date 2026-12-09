#!/usr/bin/env node
/**
 * compare-venues.mjs
 * Prints structured side-by-side matrices separating Layer 1 Primary Liquidity Venues
 * from Layer 2 Builder Frontends / Trading Terminals.
 *
 * Usage:
 *   node tools/compare-venues.mjs
 *   node tools/compare-venues.mjs --layer 1
 *   node tools/compare-venues.mjs --layer 2
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const venuesData = JSON.parse(readFileSync(join(__dirname, '../data/venues.json'), 'utf8'));
const terminalsData = JSON.parse(readFileSync(join(__dirname, '../data/terminals.json'), 'utf8'));

const layerArgIdx = process.argv.indexOf('--layer');
const layerFilter = layerArgIdx >= 0 ? process.argv[layerArgIdx + 1] : null;

if (!layerFilter || layerFilter === '1') {
  console.log(`\n=== ${venuesData.layer} (as of ${venuesData.asOf}) ===`);
  console.table(
    venuesData.venues.map((v) => ({
      Venue: v.name,
      Type: v.subCategory,
      Settlement: v.settlement,
      'Base Fees': v.baseFees.slice(0, 56),
      Funding: v.fundingInterval,
    }))
  );
}

if (!layerFilter || layerFilter === '2') {
  console.log(`\n=== ${terminalsData.layer} (as of ${terminalsData.asOf}) ===`);
  console.table(
    terminalsData.terminals.map((t) => ({
      Terminal: t.name,
      Category: t.category,
      'Underlying Liquidity': t.underlyingLiquidity.join(', '),
      'Fee Mechanism': t.feeMechanism,
    }))
  );
}
