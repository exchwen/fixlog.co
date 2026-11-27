import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateProratedUpgrade, getPlanPrice, getPricingTier, PRICING_TIERS, validatePricingTiers } from '../lib/pricing.mjs';

test('pricing tiers include exact boundary counts', () => {
  assert.equal(getPricingTier(1).id, '1-20');
  assert.equal(getPricingTier(20).id, '1-20');
  assert.equal(getPricingTier(0).id, 'free');
  assert.equal(getPricingTier(21).id, '21-50');
  assert.equal(getPricingTier(50).id, '21-50');
  assert.equal(getPricingTier(51).id, '51-100');
  assert.equal(getPricingTier(100).id, '51-100');
  assert.equal(getPricingTier(101).id, '101-250');
  assert.equal(getPricingTier(250).id, '101-250');
  assert.equal(getPricingTier(251).id, '251-499');
  assert.equal(getPricingTier(499).id, '251-499');
  assert.equal(getPricingTier(500).id, 'custom');
});

test('monthly, annual and annual savings match the published policy', () => {
  const expected = [
    [1, 0, 0, 0, 0],
    [20, 0, 0, 0, 0],
    [21, 825, 9000, 750, 900],
    [51, 1375, 15000, 1250, 1500],
    [101, 2200, 24000, 2000, 2400],
    [251, 3300, 36000, 3000, 3600],
  ];
  for (const [elevators, monthly, annual, monthlyEquivalent, savings] of expected) {
    assert.equal(getPlanPrice(elevators, 'monthly').price, monthly);
    assert.equal(getPlanPrice(elevators, 'annual').price, annual);
    assert.equal(getPlanPrice(elevators, 'annual').monthlyEquivalent, monthlyEquivalent);
    assert.equal(getPlanPrice(elevators, 'annual').annualSavings, savings);
  }
  assert.equal(getPlanPrice(0, 'monthly').price, 0);
  assert.equal(getPlanPrice(500, 'annual').price, null);
});

test('annual upgrade proration charges only the remaining term difference', () => {
  assert.equal(calculateProratedUpgrade(20, 21, 182, 365), 4488);
  assert.equal(calculateProratedUpgrade(0, 1, 182, 365), 0);
  assert.equal(calculateProratedUpgrade(20, 20, 182, 365), null);
  assert.equal(calculateProratedUpgrade(499, 500, 182, 365), null);
});

test('configured prices are used for plan display and prorated upgrades', () => {
  const configuredTiers = PRICING_TIERS.map((tier) => ({ ...tier }));
  configuredTiers[0].monthlyPrice = 120;
  configuredTiers[0].annualPrice = 1200;
  configuredTiers[1].monthlyPrice = 1000;
  configuredTiers[1].annualPrice = 12000;

  assert.equal(getPlanPrice(10, 'monthly', configuredTiers).price, 120);
  assert.equal(getPlanPrice(21, 'annual', { tiers: configuredTiers }).price, 12000);
  assert.equal(calculateProratedUpgrade(20, 21, 182, 365, configuredTiers), 5385);
});

test('pricing validation rejects missing tiers and invalid amounts', () => {
  assert.throws(() => validatePricingTiers(PRICING_TIERS.slice(1)), TypeError);
  const invalidTiers = PRICING_TIERS.map((tier) => ({ ...tier }));
  invalidTiers[1].monthlyPrice = -1;
  assert.throws(() => validatePricingTiers(invalidTiers), RangeError);
});

test('invalid count and billing interval are rejected', () => {
  assert.throws(() => getPricingTier(-1), RangeError);
  assert.throws(() => getPlanPrice(10, 'weekly'), RangeError);
});
