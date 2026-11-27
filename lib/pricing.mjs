export const PRICING_TIERS = [
  { id: '1-20', minElevators: 1, maxElevators: 20, monthlyPrice: 440, annualPrice: 4800 },
  { id: '21-50', minElevators: 21, maxElevators: 50, monthlyPrice: 825, annualPrice: 9000 },
  { id: '51-100', minElevators: 51, maxElevators: 100, monthlyPrice: 1375, annualPrice: 15000 },
  { id: '101-250', minElevators: 101, maxElevators: 250, monthlyPrice: 2200, annualPrice: 24000 },
  { id: '251-499', minElevators: 251, maxElevators: 499, monthlyPrice: 3300, annualPrice: 36000 },
];

export function getPricingTier(elevatorCount) {
  const count = Number(elevatorCount);
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError('Elevator count must be a non-negative integer.');
  }
  if (count === 0) return { id: 'free', minElevators: 0, maxElevators: 0, monthlyPrice: 0, annualPrice: 0 };
  if (count >= 500) return { id: 'custom', minElevators: 500, maxElevators: null, monthlyPrice: null, annualPrice: null };
  return PRICING_TIERS.find((tier) => count >= tier.minElevators && count <= tier.maxElevators);
}

export function getPlanPrice(elevatorCount, interval = 'monthly') {
  if (interval !== 'monthly' && interval !== 'annual') {
    throw new RangeError('Billing interval must be monthly or annual.');
  }
  const tier = getPricingTier(elevatorCount);
  return {
    ...tier,
    interval,
    price: tier[interval === 'annual' ? 'annualPrice' : 'monthlyPrice'],
    monthlyEquivalent: tier.id === 'custom' ? null : interval === 'annual' ? tier.annualPrice / 12 : tier.monthlyPrice,
    annualSavings: tier.id === 'custom' ? null : tier.monthlyPrice * 12 - tier.annualPrice,
  };
}

export function calculateProratedUpgrade(oldElevatorCount, newElevatorCount, daysRemaining, periodDays = 365) {
  const oldTier = getPricingTier(oldElevatorCount);
  const newTier = getPricingTier(newElevatorCount);
  if (newElevatorCount <= oldElevatorCount || oldTier.id === 'custom' || newTier.id === 'custom') return null;
  if (!Number.isFinite(daysRemaining) || !Number.isFinite(periodDays) || daysRemaining < 0 || periodDays <= 0) {
    throw new RangeError('Proration period must contain valid non-negative days.');
  }
  const annualDifference = newTier.annualPrice - oldTier.annualPrice;
  return Math.round(annualDifference * Math.min(daysRemaining, periodDays) / periodDays);
}
