/**
 * Future: persist orders from Stripe webhooks, admin dashboard, email notifications.
 * For v1, checkout is handled by Stripe Checkout + metadata only.
 */

export type OrderStatus = 'pending' | 'paid' | 'fulfilled'

export interface OrderStub {
  id: string
  createdAt: string
  status: OrderStatus
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function listOrdersStub(_customerEmail: string): Promise<OrderStub[]> {
  return []
}
