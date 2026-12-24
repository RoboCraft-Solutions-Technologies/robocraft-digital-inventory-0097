import { z } from 'zod';
export const availabilitySchema = z.object({ variantId: z.string(), status: z.enum(['IN_STOCK', 'LOW_STOCK', 'OUT_OF_STOCK']), availableToSell: z.boolean(), displayLabel: z.string() });
export type Availability = z.infer<typeof availabilitySchema>;
export function availabilityFor(variantId: string, onHand: number, reserved: number, threshold = 5): Availability {
  const available = Math.max(0, onHand - reserved);
  if (available === 0) return { variantId, status: 'OUT_OF_STOCK', availableToSell: false, displayLabel: 'Out of stock' };
  if (available <= threshold) return { variantId, status: 'LOW_STOCK', availableToSell: true, displayLabel: `Only ${available} left` };
  return { variantId, status: 'IN_STOCK', availableToSell: true, displayLabel: 'In stock' };
}
