import type { CartLineItem } from '@/types/cart'

export interface CreateCheckoutPayload {
  line_items: {
    name: string
    quantity: number
    unit_amount: number
    currency: string
  }[]
  metadata: Record<string, string>
  customer_email?: string
  success_url: string
  cancel_url: string
}

export async function createCheckoutSession(
  payload: CreateCheckoutPayload,
): Promise<{ url: string }> {
  const res = await fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const data = (await res.json()) as { url?: string; error?: string }

  if (!res.ok) {
    throw new Error(data.error || 'Checkout failed')
  }

  if (!data.url) {
    throw new Error('No redirect URL from server')
  }

  return { url: data.url }
}

export function cartToCheckoutLineItems(items: CartLineItem[]) {
  return items.map((item) => {
    const name =
      item.customization != null
        ? `${item.name} (custom)`
        : item.name
    return {
      name,
      quantity: item.quantity,
      unit_amount: item.unitPriceCents,
      currency: 'usd',
    }
  })
}

export function buildOrderMetadata(
  items: CartLineItem[],
  orderRef: string,
): Record<string, string> {
  const summary = items
    .map(
      (i) =>
        `${i.productSlug}x${i.quantity}@${i.unitPriceCents}`,
    )
    .join('|')
  return {
    order_ref: orderRef,
    line_summary: summary.slice(0, 500),
  }
}
