/**
 * Stripe Checkout API (Express)
 *
 * Setup (test mode):
 * 1. Create a Stripe account at https://dashboard.stripe.com
 * 2. Developers → API keys → use "Secret key" (sk_test_...) in STRIPE_SECRET_KEY
 * 3. Copy .env.example to .env and fill STRIPE_SECRET_KEY
 *
 * Test card: 4242 4242 4242 4242, any future expiry, any CVC, any postal code.
 *
 * Future webhooks (order fulfillment, emails):
 *   stripe listen --forward-to localhost:4242/api/webhook
 *   Then implement POST /api/webhook with raw body parser and stripe.webhooks.constructEvent
 */

import cors from 'cors'
import express from 'express'
import Stripe from 'stripe'

const PORT = Number(process.env.PORT) || 4242
const stripeSecret = process.env.STRIPE_SECRET_KEY

const stripe = stripeSecret ? new Stripe(stripeSecret) : null

const app = express()
app.use(cors({ origin: true }))
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, stripe: Boolean(stripe) })
})

export interface CheckoutLineItem {
  name: string
  quantity: number
  unit_amount: number
  currency?: string
}

app.post(
  '/api/create-checkout-session',
  async (req, res): Promise<void> => {
    if (!stripe) {
      res.status(503).json({
        error:
          'Stripe is not configured. Set STRIPE_SECRET_KEY in .env (see server/index.ts comments).',
      })
      return
    }

    try {
      const body = req.body as {
        line_items?: CheckoutLineItem[]
        success_url?: string
        cancel_url?: string
        metadata?: Record<string, string>
        customer_email?: string
      }

      const items = body.line_items
      if (!Array.isArray(items) || items.length === 0) {
        res.status(400).json({ error: 'line_items required' })
        return
      }

      for (const item of items) {
        if (
          !item.name ||
          typeof item.quantity !== 'number' ||
          item.quantity < 1 ||
          typeof item.unit_amount !== 'number' ||
          item.unit_amount < 1
        ) {
          res.status(400).json({ error: 'Invalid line item' })
          return
        }
      }

      const origin =
        req.get('origin') ||
        (typeof req.headers.referer === 'string'
          ? new URL(req.headers.referer).origin
          : null) ||
        'http://localhost:5173'

      const successUrl =
        body.success_url ||
        `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`
      const cancelUrl = body.cancel_url || `${origin}/checkout/cancel`

      const metadata: Record<string, string> = { ...body.metadata }
      // Stripe metadata values max 500 chars; trim long payloads
      for (const key of Object.keys(metadata)) {
        if (metadata[key] && metadata[key].length > 500) {
          metadata[key] = `${metadata[key].slice(0, 497)}...`
        }
      }

      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: items.map((item) => ({
          quantity: item.quantity,
          price_data: {
            currency: (item.currency || 'usd').toLowerCase(),
            unit_amount: Math.round(item.unit_amount),
            product_data: {
              name: item.name,
            },
          },
        })),
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata,
        ...(body.customer_email
          ? { customer_email: body.customer_email }
          : {}),
      })

      if (!session.url) {
        res.status(500).json({ error: 'No checkout URL returned' })
        return
      }

      res.json({ url: session.url, id: session.id })
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Checkout failed'
      console.error(e)
      res.status(500).json({ error: message })
    }
  },
)

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
  if (!stripe) {
    console.warn(
      '[stripe] STRIPE_SECRET_KEY missing — POST /api/create-checkout-session will return 503',
    )
  }
})
