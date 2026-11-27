export type BillingInterval = 'monthly' | 'annual';

export interface PricingTier {
  id: string;
  minElevators: number;
  maxElevators: number | null;
  monthlyPrice: number | null;
  annualPrice: number | null;
}

export const PRICING_TIERS: PricingTier[];
export function validatePricingTiers(input: PricingTier[] | { tiers: PricingTier[] }): PricingTier[];
export function getPricingTier(elevatorCount: number, pricingConfig?: PricingTier[] | { tiers: PricingTier[] }): PricingTier;
export function getPlanPrice(elevatorCount: number, interval?: BillingInterval, pricingConfig?: PricingTier[] | { tiers: PricingTier[] }): PricingTier & {
  interval: BillingInterval;
  price: number | null;
  monthlyEquivalent: number | null;
  annualSavings: number | null;
};
export function calculateProratedUpgrade(
  oldElevatorCount: number,
  newElevatorCount: number,
  daysRemaining: number,
  periodDays?: number,
  pricingConfig?: PricingTier[] | { tiers: PricingTier[] },
): number | null;
