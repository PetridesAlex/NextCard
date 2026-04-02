import type { Product } from '@/types/product'

/** Quantity tiers — unit price multiplier applied to base cents from product */
const TIERS: { minQty: number; multiplier: number }[] = [
  { minQty: 50, multiplier: 1.15 },
  { minQty: 100, multiplier: 1 },
  { minQty: 250, multiplier: 0.92 },
  { minQty: 500, multiplier: 0.85 },
  { minQty: 1000, multiplier: 0.78 },
]

export function unitPriceCentsForQuantity(
  product: Product,
  quantity: number,
): number {
  const base = product.priceFromCents
  let mult = 1
  for (const t of TIERS) {
    if (quantity >= t.minQty) mult = t.multiplier
  }
  return Math.round(base * mult)
}

export function formatMoney(cents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100)
}

export function formatMoneyDetailed(cents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100)
}
