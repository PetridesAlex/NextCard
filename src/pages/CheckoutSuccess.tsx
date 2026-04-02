import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function CheckoutSuccess() {
  const [params] = useSearchParams()
  const sessionId = params.get('session_id')
  const { clear } = useCart()

  useEffect(() => {
    if (sessionId) clear()
  }, [sessionId, clear])

  return (
    <div className="bg-bg py-24 sm:py-32">
      <Container narrow className="text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Thank you
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Your order is confirmed
        </h1>
        <p className="mx-auto mt-4 max-w-lg font-sans leading-relaxed text-muted">
          Payment was successful. You will receive a receipt by email shortly. We will
          notify you when your cards ship.
        </p>
        {sessionId ? (
          <p className="mt-8 font-mono text-xs text-muted">
            Session reference: {sessionId}
          </p>
        ) : null}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/shop" variant="accent">
            Continue shopping
          </Button>
          <Button to="/" variant="outline">
            Back home
          </Button>
        </div>
      </Container>
    </div>
  )
}
