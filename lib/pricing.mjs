export const PRICING_TIERS = [
  { id: '1-20', minElevators: 1, maxElevators: 20, monthlyPrice: 0, annualPrice: 0 },
  { id: '21-50', minElevators: 21, maxElevators: 50, monthlyPrice: 825, annualPrice: 9000 },
  { id: '51-100', minElevators: 51, maxElevators: 100, monthlyPrice: 1375, annualPrice: 15000 },
  { id: '101-250', minElevators: 101, maxElevators: 250, monthlyPrice: 2200, annualPrice: 24000 },
  { id: '251-499', minElevators: 251, maxElevators: 499, monthlyPrice: 3300, annualPrice: 36000 },
];

export function validatePricingTiers(input) {
  const tiers = Array.isArray(input) ? input : input?.tiers;
  if (!Array.isArray(tiers) || tiers.length !== PRICING_TIERS.length) {
    throw new TypeError('Pricing must include every standard elevator tier.');
  }

  const tiersById = new Map();
  for (const tier of tiers) {
    if (!tier || typeof tier.id !== 'string' || tiersById.has(tier.id)) {
      throw new TypeError('Pricing tiers must have unique, valid IDs.');
    }
    tiersById.set(tier.id, tier);
  }

  return PRICING_TIERS.map((definition) => {
    const tier = tiersById.get(definition.id);
    if (!tier) {
      throw new TypeError(`Pricing tier "${definition.id}" is missing.`);
    }
    for (const field of ['monthlyPrice', 'annualPrice']) {
      if (!Number.isSafeInteger(tier[field]) || tier[field] < 0) {
        throw new RangeError(`${definition.id} ${field} must be a non-negative safe integer.`);
      }
    }
    return {
      ...definition,
      monthlyPrice: tier.monthlyPrice,
      annualPrice: tier.annualPrice,
    };
  });
}

function getConfiguredTiers(pricingConfig) {
  return pricingConfig == null ? PRICING_TIERS : validatePricingTiers(pricingConfig);
}

export function getPricingTier(elevatorCount, pricingConfig) {
  const count = Number(elevatorCount);
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError('Elevator count must be a non-negative integer.');
  }
  const tiers = getConfiguredTiers(pricingConfig);
  if (count === 0) return { id: 'free', minElevators: 0, maxElevators: 0, monthlyPrice: 0, annualPrice: 0 };
  if (count >= 500) return { id: 'custom', minElevators: 500, maxElevators: null, monthlyPrice: null, annualPrice: null };
  return tiers.find((tier) => count >= tier.minElevators && count <= tier.maxElevators);
}

export function getPlanPrice(elevatorCount, interval = 'monthly', pricingConfig) {
  if (interval !== 'monthly' && interval !== 'annual') {
    throw new RangeError('Billing interval must be monthly or annual.');
  }
  const tier = getPricingTier(elevatorCount, pricingConfig);
  return {
    ...tier,
    interval,
    price: tier[interval === 'annual' ? 'annualPrice' : 'monthlyPrice'],
    monthlyEquivalent: tier.id === 'custom' ? null : interval === 'annual' ? tier.annualPrice / 12 : tier.monthlyPrice,
    annualSavings: tier.id === 'custom' ? null : tier.monthlyPrice * 12 - tier.annualPrice,
  };
}

export function calculateProratedUpgrade(oldElevatorCount, newElevatorCount, daysRemaining, periodDays = 365, pricingConfig) {
  const oldTier = getPricingTier(oldElevatorCount, pricingConfig);
  const newTier = getPricingTier(newElevatorCount, pricingConfig);
  if (newElevatorCount <= oldElevatorCount || oldTier.id === 'custom' || newTier.id === 'custom') return null;
  if (!Number.isFinite(daysRemaining) || !Number.isFinite(periodDays) || daysRemaining < 0 || periodDays <= 0) {
    throw new RangeError('Proration period must contain valid non-negative days.');
  }
  const annualDifference = newTier.annualPrice - oldTier.annualPrice;
  return Math.round(annualDifference * Math.min(daysRemaining, periodDays) / periodDays);
}
