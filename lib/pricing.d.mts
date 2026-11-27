export type BillingInterval = 'monthly' | 'annual';

export interface PricingTier {
  id: string;
  minElevators: number;
  maxElevators: number | null;
  monthlyPrice: number | null;
  annualPrice: number | null;
}

export const PRICING_TIERS: PricingTier[];
export function getPricingTier(elevatorCount: number): PricingTier;
export function getPlanPrice(elevatorCount: number, interval?: BillingInterval): PricingTier & {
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
): number | null;
