import { useMemo, useState } from 'react'
import {
  buildOrderMetadata,
  cartToCheckoutLineItems,
  createCheckoutSession,
} from '@/lib/stripe-client'
import { formatMoney, formatMoneyDetailed } from '@/lib/pricing'
import { getProductById } from '@/data/products'
import { useCart } from '@/hooks/useCart'
import type { CartLineItem } from '@/types/cart'
import { CartLineCard } from '@/components/cart/CartLineCard'
import {
  CheckoutJourneyColumn,
  CheckoutStepBlock,
  CheckoutTotalBar,
} from '@/components/cart/CheckoutJourneyColumn'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Input, Label } from '@/components/ui/Input'
import { StoreRegionBarCart } from '@/components/layout/StoreRegionBar'

const PROMO_CODES: Record<string, number> = {
  SAVE10: 0.1,
  WELCOME15: 0.15,
}

function distributeDiscount(
  items: CartLineItem[],
  discountCents: number,
): CartLineItem[] {
  if (discountCents <= 0) return items
  const subtotal = items.reduce((s, i) => s + i.unitPriceCents * i.quantity, 0)
  if (subtotal <= 0) return items
  return items.map((i) => {
    const lineTotal = i.unitPriceCents * i.quantity
    const ratio = lineTotal / subtotal
    const lineDiscount = Math.round(discountCents * ratio)
    const newLineTotal = Math.max(0, lineTotal - lineDiscount)
    const newUnit = Math.max(1, Math.round(newLineTotal / i.quantity))
    return { ...i, unitPriceCents: newUnit }
  })
}

export function Cart() {
  const { items, updateQuantity, removeItem, subtotalCents } = useCart()
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState<string | null>(null)
  const [promoError, setPromoError] = useState<string | null>(null)

  const [ship, setShip] = useState({
    fullName: '',
    line1: '',
    city: '',
    postal: '',
    country: 'CY',
    email: '',
  })

  const discountRate = promoApplied ? PROMO_CODES[promoApplied] ?? 0 : 0
  const discountCents = Math.round(subtotalCents * discountRate)
  const afterDiscount = subtotalCents - discountCents

  const adjustedItems = useMemo(
    () => distributeDiscount(items, discountCents),
    [items, discountCents],
  )

  const applyPromo = () => {
    const key = promo.trim().toUpperCase()
    if (!key) {
      setPromoError('Enter a code')
      return
    }
    if (PROMO_CODES[key] == null) {
      setPromoError('Invalid code (try SAVE10 or WELCOME15)')
      setPromoApplied(null)
      return
    }
    setPromoApplied(key)
    setPromoError(null)
  }

  const [loading, setLoading] = useState(false)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)

  const handleCheckout = async () => {
    if (items.length === 0) return
    if (!ship.email.trim()) {
      setCheckoutError('Please enter your email for the receipt.')
      return
    }
    setCheckoutError(null)
    setLoading(true)
    try {
      const origin = window.location.origin
      const lineItems = cartToCheckoutLineItems(adjustedItems)
      const orderRef = `ORD-${Date.now().toString(36).toUpperCase()}`
      const meta = {
        ...buildOrderMetadata(adjustedItems, orderRef),
        shipping_name: ship.fullName.slice(0, 500),
        shipping_line1: ship.line1.slice(0, 500),
        shipping_city: ship.city.slice(0, 500),
        shipping_postal: ship.postal.slice(0, 500),
        shipping_country: ship.country.slice(0, 500),
      }

      const { url } = await createCheckoutSession({
        line_items: lineItems,
        metadata: meta,
        customer_email: ship.email,
        success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/checkout/cancel`,
      })
      window.location.assign(url)
    } catch (e) {
      setCheckoutError(e instanceof Error ? e.message : 'Checkout failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-bg py-12 sm:py-16">
      <Container>
        <h1 className="font-display text-3xl font-semibold text-ink">Your cart</h1>
        <p className="mt-2 font-sans text-muted">
          Review your cards, then checkout securely with Stripe.
        </p>

        <div className="mt-6">
          <StoreRegionBarCart />
        </div>

        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-border bg-surface p-12 text-center">
            <p className="font-sans text-muted">Your cart is empty.</p>
            <Button to="/shop" variant="accent" className="mt-6">
              Browse collections
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(300px,420px)] lg:items-start">
            <div className="space-y-5">
              {items.map((item) => (
                <CartLineCard
                  key={item.id}
                  item={item}
                  product={getProductById(item.productId)}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>

            <CheckoutJourneyColumn>
              <div className="mb-6 border-b border-border/60 pb-5">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-accent">
                  Secure checkout
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-ink">
                  Complete your order
                </p>
                <p className="sr-only">Step 2 of 3: review totals and enter delivery details before payment.</p>
                <div className="mt-3 flex gap-1.5" aria-hidden>
                  <span className="h-1 flex-1 rounded-full bg-ink" />
                  <span className="h-1 flex-1 rounded-full bg-ink" />
                  <span className="h-1 flex-1 rounded-full bg-border" />
                </div>
              </div>

              <div className="space-y-8">
                <CheckoutStepBlock
                  step={1}
                  title="Order summary"
                  subtitle="Review totals before payment"
                >
                  <div className="space-y-1">
                    <CheckoutTotalBar
                      label="Subtotal"
                      amount={formatMoneyDetailed(subtotalCents)}
                    />
                    {promoApplied ? (
                      <CheckoutTotalBar
                        tone="discount"
                        label={`Discount (${promoApplied})`}
                        amount={`-${formatMoneyDetailed(discountCents)}`}
                      />
                    ) : null}
                    <div className="my-3 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                    <CheckoutTotalBar
                      label="Total due"
                      amount={formatMoneyDetailed(afterDiscount)}
                      highlight
                    />
                  </div>

                  <div className="mt-5 border-t border-border/50 pt-5">
                    <Label htmlFor="promo" className="text-ink/80">
                      Promo code
                    </Label>
                    <div className="mt-2 flex gap-2">
                      <Input
                        id="promo"
                        value={promo}
                        onChange={(e) => setPromo(e.target.value)}
                        placeholder="SAVE10"
                        className="border-border/80 bg-surface/80 shadow-[inset_0_2px_4px_rgba(17,16,14,0.04)]"
                      />
                      <Button type="button" variant="outline" onClick={applyPromo} className="shrink-0 px-5">
                        Apply
                      </Button>
                    </div>
                    {promoError ? (
                      <p className="mt-2 font-sans text-xs text-red-700">{promoError}</p>
                    ) : null}
                  </div>
                </CheckoutStepBlock>

                <CheckoutStepBlock
                  step={2}
                  title="Delivery details"
                  subtitle="Receipt & shipping address"
                >
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="email">Email (for receipt)</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={ship.email}
                        onChange={(e) => setShip((s) => ({ ...s, email: e.target.value }))}
                        className="border-border/80 bg-surface/80 shadow-[inset_0_2px_4px_rgba(17,16,14,0.04)]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="fullName">Full name</Label>
                      <Input
                        id="fullName"
                        value={ship.fullName}
                        onChange={(e) => setShip((s) => ({ ...s, fullName: e.target.value }))}
                        className="border-border/80 bg-surface/80 shadow-[inset_0_2px_4px_rgba(17,16,14,0.04)]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="line1">Address line 1</Label>
                      <Input
                        id="line1"
                        value={ship.line1}
                        onChange={(e) => setShip((s) => ({ ...s, line1: e.target.value }))}
                        className="border-border/80 bg-surface/80 shadow-[inset_0_2px_4px_rgba(17,16,14,0.04)]"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={ship.city}
                          onChange={(e) => setShip((s) => ({ ...s, city: e.target.value }))}
                          className="border-border/80 bg-surface/80 shadow-[inset_0_2px_4px_rgba(17,16,14,0.04)]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="postal">Postal code</Label>
                        <Input
                          id="postal"
                          value={ship.postal}
                          onChange={(e) => setShip((s) => ({ ...s, postal: e.target.value }))}
                          className="border-border/80 bg-surface/80 shadow-[inset_0_2px_4px_rgba(17,16,14,0.04)]"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={ship.country}
                        onChange={(e) => setShip((s) => ({ ...s, country: e.target.value }))}
                        className="border-border/80 bg-surface/80 shadow-[inset_0_2px_4px_rgba(17,16,14,0.04)]"
                      />
                    </div>
                  </div>
                </CheckoutStepBlock>
              </div>

              <div className="mt-8 space-y-4">
                {checkoutError ? (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm text-red-800">
                    {checkoutError}
                  </p>
                ) : null}

                <Button
                  type="button"
                  variant="accent"
                  className="w-full py-4 text-base shadow-[0_8px_24px_-6px_rgba(184,149,106,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]"
                  disabled={loading}
                  onClick={handleCheckout}
                >
                  {loading ? 'Redirecting…' : `Pay ${formatMoney(afterDiscount)} with Stripe`}
                </Button>
                <p className="text-center font-sans text-[11px] leading-relaxed text-muted">
                  Encrypted checkout via Stripe. Test card: 4242 4242 4242 4242.
                </p>
              </div>
            </CheckoutJourneyColumn>
          </div>
        )}
      </Container>
    </div>
  )
}
