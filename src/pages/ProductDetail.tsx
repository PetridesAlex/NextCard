import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProductBySlug, getRelatedProducts } from '@/data/products'
import { formatMoney, unitPriceCentsForQuantity } from '@/lib/pricing'
import { snapshotFromCustomizer } from '@/types/cart'
import { defaultCustomizerState } from '@/types/customizer'
import { useCart } from '@/hooks/useCart'
import { ProductGallery } from '@/components/product/ProductGallery'
import { RelatedProducts } from '@/components/product/RelatedProducts'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const product = slug ? getProductBySlug(slug) : undefined
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(100)

  const unitCents = useMemo(() => {
    if (!product) return 0
    return unitPriceCentsForQuantity(product, quantity)
  }, [product, quantity])

  const related = product ? getRelatedProducts(product) : []

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink">Product not found</h1>
        <Button to="/shop" variant="accent" className="mt-6">
          Back to shop
        </Button>
      </Container>
    )
  }

  const baseQty = [50, 100, 250, 500, 1000]

  const handleAddToCart = () => {
    const snap = snapshotFromCustomizer(defaultCustomizerState())
    addItem({
      productId: product.id,
      productSlug: product.slug,
      name: product.name,
      quantity,
      unitPriceCents: unitCents,
      customization: snap,
    })
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  return (
    <>
      <Container className="py-12 sm:py-16">
        <p className="font-sans text-sm text-muted">
          <Link to="/shop" className="hover:text-ink">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{product.name}</span>
        </p>
        <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} alt={product.name} />
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {product.collectionLabel}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
              {product.name}
            </h1>
            <p className="mt-2 font-sans text-lg text-muted">{product.tagline}</p>
            <p className="mt-6 font-sans leading-relaxed text-muted">{product.description}</p>

            <ul className="mt-8 space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex gap-2 font-sans text-sm text-ink">
                  <span className="text-accent">✓</span> {f}
                </li>
              ))}
            </ul>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
                  Materials
                </p>
                <ul className="mt-2 space-y-1 font-sans text-sm text-ink">
                  {product.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
                  Finishes
                </p>
                <ul className="mt-2 space-y-1 font-sans text-sm text-ink">
                  {product.finishes.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
                Quantity
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {baseQty.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuantity(q)}
                    className={`rounded-full px-4 py-2 font-sans text-sm font-medium transition ${
                      quantity === q
                        ? 'bg-ink text-bg'
                        : 'bg-bg text-muted ring-1 ring-border hover:text-ink'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
              <p className="mt-6 font-display text-3xl font-semibold text-ink">
                {formatMoney(unitCents * quantity, product.currency)}
                <span className="ml-2 font-sans text-sm font-normal text-muted">
                  total ({quantity} cards)
                </span>
              </p>
              <p className="mt-1 font-sans text-sm text-muted">
                {formatMoney(unitCents, product.currency)} per card
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="accent" onClick={handleAddToCart}>
                Add to cart
              </Button>
              <Button variant="outline" onClick={handleBuyNow}>
                Buy now
              </Button>
              <Button to={`/customize/${product.slug}`} variant="ghost">
                Full customization
              </Button>
            </div>
          </div>
        </div>
      </Container>

      <Container className="border-t border-border py-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Reviews</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {product.reviews.map((r) => (
            <div key={r.author} className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-sans text-sm text-accent">
                {'★'.repeat(r.rating)}
                {'☆'.repeat(5 - r.rating)}
              </p>
              <p className="mt-3 font-sans text-ink">{r.text}</p>
              <p className="mt-4 font-sans text-sm font-medium text-ink">{r.author}</p>
            </div>
          ))}
        </div>
      </Container>

      <RelatedProducts products={related} />
    </>
  )
}
