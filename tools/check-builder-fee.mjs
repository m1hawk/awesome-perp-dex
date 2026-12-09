#!/usr/bin/env node
/**
 * check-builder-fee.mjs
 * Audits a wallet's effective Hyperliquid trading fee rates (userFees) and checks the
 * approved maxBuilderFee cap for a given third-party trading terminal / wrapper builder address.
 *
 * Usage:
 *   node tools/check-builder-fee.mjs 0xYourWalletAddress [0xBuilderAddress]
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

function isHexAddr(s) {
  return typeof s === 'string' && /^0x[a-fA-F0-9]{40}$/.test(s);
}

async function main() {
  const user = process.argv[2];
  const builder = process.argv[3];

  if (!isHexAddr(user)) {
    console.log('Usage: node tools/check-builder-fee.mjs <user_0x_address> [builder_0x_address]');
    console.log('Example: node tools/check-builder-fee.mjs 0x0000000000000000000000000000000000000000');
    process.exit(1);
  }

  const fees = await postInfo({ type: 'userFees', user });
  const perpTakerPct = Number(fees.userCrossRate || 0) * 100;
  const perpMakerPct = Number(fees.userAddRate || 0) * 100;
  const refDiscountPct = Number(fees.activeReferralDiscount || 0) * 100;
  const stakingDiscountPct = Number(fees.activeStakingDiscount?.discount || 0) * 100;

  console.log(`\nHyperliquid Fee & Builder-Code Audit for ${user}`);
  console.log(`Timestamp: ${new Date().toISOString()}`);
  console.log(`  • Effective Perp Taker Rate : ${perpTakerPct.toFixed(5)}% (${(perpTakerPct * 100).toFixed(2)} bps)`);
  console.log(`  • Effective Perp Maker Rate : ${perpMakerPct.toFixed(5)}% (${(perpMakerPct * 100).toFixed(2)} bps)`);
  console.log(`  • Active Referral Discount  : ${refDiscountPct.toFixed(2)}%`);
  console.log(`  • Active Staking Discount   : ${stakingDiscountPct.toFixed(2)}%`);

  if (builder) {
    if (!isHexAddr(builder)) {
      throw new Error('Optional builder address must be a valid 42-character 0x EVM address.');
    }
    const maxTenthsBps = await postInfo({ type: 'maxBuilderFee', user, builder });
    const bps = Number(maxTenthsBps || 0) / 10;
    const pct = bps / 100;
    console.log(`\nBuilder Fee Authorization Check (${builder}):`);
    console.log(`  • Approved Max Builder Fee  : ${bps.toFixed(2)} bps (${pct.toFixed(4)}% extra on top of protocol fees)`);
    console.log(
      `  • Status                    : ${bps > 0 ? 'AUTHORIZED — orders routed via this terminal can add up to this cap.' : 'NOT AUTHORIZED (0 bps)'}`
    );
  } else {
    console.log('\nTip: Pass a second 0x builder address to inspect your approved ApproveBuilderFee cap for a specific third-party terminal.');
  }
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
