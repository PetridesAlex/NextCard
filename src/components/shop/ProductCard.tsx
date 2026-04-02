import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Product } from '@/types/product'
import { formatMoney } from '@/lib/pricing'
import { Button } from '@/components/ui/Button'

export function ProductCard({
  product,
  className = '',
  layout = 'default',
  categoryLabel,
  badge,
  premiumCopy,
}: {
  product: Product
  className?: string
  /** `shop` — larger imagery & type for the main shop grid */
  layout?: 'default' | 'shop'
  categoryLabel?: string
  /** Short prestige chip on the image (e.g. homepage featured) */
  badge?: string
  /** Overrides body copy when set — use for curated marketing lines */
  premiumCopy?: string
}) {
  const isShop = layout === 'shop'
  const labelLine = categoryLabel ?? product.collectionLabel
  const bodyCopy = premiumCopy ?? product.shortDescription

  return (
    <motion.article
      whileHover={{ y: isShop ? -8 : -6 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card ${isShop ? 'rounded-3xl shadow-[0_20px_50px_-20px_rgba(17,16,14,0.15)] ring-1 ring-white/70' : ''} ${className}`}
    >
      <Link
        to={`/shop/${product.slug}`}
        aria-label={`${product.name} — view product`}
        className={`relative block overflow-hidden bg-bg ${isShop ? 'aspect-[16/11] min-h-[220px] sm:min-h-[260px] lg:min-h-[280px]' : 'aspect-[4/3]'}`}
      >
        <div
          className="h-full w-full bg-green-600 transition duration-500 group-hover:scale-[1.04]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80"
          aria-hidden
        />
        <span className="absolute left-4 top-4 rounded-full bg-hero/90 px-3 py-1.5 font-nav text-[10px] font-semibold uppercase tracking-[0.14em] text-bg backdrop-blur-sm sm:left-5 sm:top-5">
          {product.materialLabel}
        </span>
        {isShop ? (
          <span className="absolute bottom-4 left-4 font-sans text-xs font-medium text-white/90 drop-shadow sm:bottom-5 sm:left-5">
            From {formatMoney(product.priceFromCents, product.currency)}
          </span>
        ) : null}
      </Link>
      <div className={`flex flex-1 flex-col ${isShop ? 'p-6 sm:p-8' : 'p-5'}`}>
        <div className="flex flex-wrap items-center gap-2">
          {badge ? (
            <span className="inline-flex rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-nav text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
              {badge}
            </span>
          ) : null}
          <p
            className={`font-nav text-[11px] font-semibold uppercase tracking-[0.18em] ${
              badge ? 'text-muted' : 'text-accent'
            }`}
          >
            {labelLine}
          </p>
        </div>
        <Link to={`/shop/${product.slug}`}>
          <h3
            className={`mt-2 font-display font-semibold text-ink transition group-hover:text-accent ${isShop ? 'text-xl sm:text-2xl' : 'text-lg'}`}
          >
            {product.name}
          </h3>
        </Link>
        <p
          className={`mt-3 flex-1 ${isShop ? 'line-clamp-3 font-sans text-sm leading-relaxed text-muted sm:text-base' : premiumCopy ? 'font-nav text-[13px] font-semibold tracking-[0.06em] text-ink/75' : 'line-clamp-2 font-sans text-sm leading-relaxed text-muted'}`}
        >
          {bodyCopy}
        </p>
        {!isShop ? (
          <p className="mt-4 font-sans text-sm text-ink">
            From {formatMoney(product.priceFromCents, product.currency)}
          </p>
        ) : (
          <p className="mt-4 font-sans text-sm font-medium text-ink">
            {formatMoney(product.priceFromCents, product.currency)}
            <span className="font-normal text-muted"> starting</span>
          </p>
        )}
        <Button
          to={`/customize/${product.slug}`}
          variant="accent"
          className={`w-full font-semibold ${
            isShop
              ? 'mt-5 py-2.5 text-xs sm:text-sm'
              : 'mt-4 px-4 py-1.5 text-[11px] font-semibold tracking-wide'
          }`}
        >
          Customize now
        </Button>
      </div>
    </motion.article>
  )
}
