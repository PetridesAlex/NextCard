import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProductBySlug } from '@/data/products'
import { formatMoney, unitPriceCentsForQuantity } from '@/lib/pricing'
import { snapshotFromCustomizer } from '@/types/cart'
import {
  defaultCustomizerState,
  seedCustomizerFromProduct,
  type CustomizerState,
} from '@/types/customizer'
import { useCart } from '@/hooks/useCart'
import { CustomizerForm } from '@/components/customizer/CustomizerForm'
import { LivePreview } from '@/components/customizer/LivePreview'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function Customize() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined
  const navigate = useNavigate()
  const { addItem } = useCart()

  const [state, setState] = useState<CustomizerState>(() => {
    const base = defaultCustomizerState()
    const p = slug ? getProductBySlug(slug) : undefined
    return p ? { ...base, ...seedCustomizerFromProduct(p) } : base
  })

  const [logoObjectUrl, setLogoObjectUrl] = useState<string | null>(null)

  useEffect(() => {
    return () => {
      if (logoObjectUrl) URL.revokeObjectURL(logoObjectUrl)
    }
  }, [logoObjectUrl])

  const onLogoChange = (file: File | null) => {
    if (logoObjectUrl) URL.revokeObjectURL(logoObjectUrl)
    setLogoObjectUrl(null)
    if (!file) {
      setState((s) => ({ ...s, logoDataUrl: null }))
      return
    }
    const url = URL.createObjectURL(file)
    setLogoObjectUrl(url)
    setState((s) => ({ ...s, logoDataUrl: url }))
  }

  const unitCents = useMemo(() => {
    if (!product) return 0
    return unitPriceCentsForQuantity(product, state.quantity)
  }, [product, state.quantity])

  const totalCents = unitCents * state.quantity

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="font-display text-2xl font-semibold">Product not found</h1>
        <Button to="/shop" variant="accent" className="mt-6">
          Back to shop
        </Button>
      </Container>
    )
  }

  const addWithCustomization = () => {
    const snap = snapshotFromCustomizer(state)
    addItem({
      productId: product.id,
      productSlug: product.slug,
      name: `${product.name} — custom`,
      quantity: state.quantity,
      unitPriceCents: unitCents,
      customization: snap,
    })
  }

  return (
    <div className="bg-bg py-12 sm:py-16">
      <Container>
        <p className="font-sans text-sm text-muted">
          <Link to="/shop" className="hover:text-ink">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <Link to={`/shop/${product.slug}`} className="hover:text-ink">
            {product.name}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">Customize</span>
        </p>

        <div className="mt-8 lg:flex lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Design your {product.name}
            </h1>
            <p className="mt-2 max-w-xl font-sans text-muted">{product.tagline}</p>
          </div>
          <div className="mt-6 text-right lg:mt-0">
            <p className="font-display text-2xl font-semibold text-ink">
              {formatMoney(totalCents, product.currency)}
            </p>
            <p className="font-sans text-sm text-muted">
              {formatMoney(unitCents, product.currency)} per card · {state.quantity} cards
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_420px]">
          <CustomizerForm state={state} setState={setState} onLogoChange={onLogoChange} />

          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Live preview
            </p>
            <div className="mt-4">
              <LivePreview state={state} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="accent" onClick={addWithCustomization}>
                Add to cart
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  addWithCustomization()
                  navigate('/cart')
                }}
              >
                Buy now
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
