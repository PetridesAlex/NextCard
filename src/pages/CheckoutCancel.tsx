import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function CheckoutCancel() {
  return (
    <div className="bg-bg py-24 sm:py-32">
      <Container narrow className="text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-muted">
          Checkout cancelled
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
          No worries — your cart is waiting
        </h1>
        <p className="mx-auto mt-4 max-w-lg font-sans leading-relaxed text-muted">
          You can return to your cart anytime and complete your order when you are ready.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/cart" variant="accent">
            Back to cart
          </Button>
          <Button to="/shop" variant="outline">
            Browse shop
          </Button>
        </div>
        <p className="mt-10 font-sans text-sm text-muted">
          Questions?{' '}
          <Link to="/contact" className="text-ink underline-offset-4 hover:underline">
            Contact us
          </Link>
        </p>
      </Container>
    </div>
  )
}
