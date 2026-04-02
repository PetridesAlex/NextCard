import { Link } from 'react-router-dom'
import type { Product } from '@/types/product'
import type { CartLineItem } from '@/types/cart'
import { formatMoneyDetailed } from '@/lib/pricing'

function displayTitle(item: CartLineItem, product: Product | undefined): string {
  if (product?.name) return product.name
  return item.name.replace(/\s*[—–-]\s*custom\s*$/i, '').trim() || item.name
}

/** Full editor flow uses `Product — custom` in the line name; quick add keeps catalog title only. */
function lineKind(item: CartLineItem): 'full-custom' | 'personalized' | 'standard' {
  if (/\s[—–-]\s*custom\s*$/i.test(item.name)) return 'full-custom'
  if (item.customization) return 'personalized'
  return 'standard'
}

export function CartLineCard({
  item,
  product,
  onUpdateQuantity,
  onRemove,
}: {
  item: CartLineItem
  product: Product | undefined
  onUpdateQuantity: (lineId: string, quantity: number) => void
  onRemove: (lineId: string) => void
}) {
  const title = displayTitle(item, product)
  const lineTotalCents = item.unitPriceCents * item.quantity
  const kind = lineKind(item)

  const dec = () => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
  const inc = () => onUpdateQuantity(item.id, item.quantity + 1)

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-stretch">
        <Link
          to={`/shop/${item.productSlug}`}
          className="relative aspect-[16/10] w-full shrink-0 bg-bg sm:aspect-auto sm:h-auto sm:w-44 lg:w-52"
        >
          {product?.images[0] ? (
            <img
              src={product.images[0]}
              alt=""
              className="h-full w-full object-cover transition hover:opacity-95"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full min-h-[140px] items-center justify-center font-sans text-sm text-muted">
              Preview
            </div>
          )}
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {kind === 'full-custom' ? (
                  <span className="inline-flex items-center rounded-full bg-accent-subtle px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-ink/80 ring-1 ring-accent/30">
                    Custom design
                  </span>
                ) : kind === 'personalized' ? (
                  <span className="inline-flex items-center rounded-full bg-bg px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-muted ring-1 ring-border">
                    Your details
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-bg px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-muted ring-1 ring-border">
                    Standard
                  </span>
                )}
              </div>
              <Link
                to={`/shop/${item.productSlug}`}
                className="block font-display text-xl font-semibold leading-snug text-ink transition hover:text-accent"
              >
                {title}
              </Link>
              {item.customization?.fullName && kind !== 'standard' ? (
                <p className="font-sans text-sm text-muted">
                  <span className="text-ink/70">Name on card: </span>
                  {item.customization.fullName}
                </p>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="self-start rounded-full px-3 py-1.5 font-sans text-sm text-muted transition hover:bg-bg hover:text-ink"
            >
              Remove
            </button>
          </div>

          <div className="flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
                Quantity
              </span>
              <div className="inline-flex items-center rounded-full border border-border bg-bg p-1 shadow-sm">
                <button
                  type="button"
                  onClick={dec}
                  disabled={item.quantity <= 1}
                  className="flex h-10 w-10 items-center justify-center rounded-full font-sans text-lg text-ink transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span
                  className="min-w-[3rem] text-center font-sans text-sm font-semibold tabular-nums text-ink"
                  aria-live="polite"
                >
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={inc}
                  className="flex h-10 w-10 items-center justify-center rounded-full font-sans text-lg text-ink transition hover:bg-surface"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
                Line total
              </p>
              <p className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-ink">
                {formatMoneyDetailed(lineTotalCents)}
              </p>
              <p className="mt-1 font-sans text-sm text-muted">
                {formatMoneyDetailed(item.unitPriceCents)} each
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
