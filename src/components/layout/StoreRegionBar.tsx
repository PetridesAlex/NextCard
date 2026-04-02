import { Link } from 'react-router-dom'
import { STORE_REGION } from '@/data/store-region'
import { Container } from '@/components/ui/Container'

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 10.5c0 7-7.5 11-7.5 11S4.5 17.5 4.5 10.5a7.5 7.5 0 1115 0z"
      />
    </svg>
  )
}

/** Slim site-wide strip — primary region (Cyprus). */
export function StoreRegionBarHeader() {
  return (
    <div className="border-b border-white/10 bg-hero">
      <Container className="grid grid-cols-1 items-center justify-items-center gap-y-2 py-2.5 sm:grid-cols-[1fr_auto_1fr] sm:gap-y-0 sm:py-2">
        <p className="flex max-w-[95vw] flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center font-sans text-xs font-medium leading-snug tracking-wide text-white/95 sm:col-start-2 sm:max-w-none sm:justify-self-center sm:text-sm">
          <span className="text-lg leading-none sm:text-xl" aria-hidden>
            🇨🇾
          </span>
          <span className="inline-flex max-w-[min(100%,42rem)] flex-wrap items-center justify-center gap-x-1.5 sm:gap-x-2">
            <span className="font-semibold text-white">{STORE_REGION.headline}</span>
            <span className="hidden text-[15px] leading-snug text-white/75 sm:inline lg:text-base">
              <span className="text-white/50" aria-hidden>
                ·
              </span>{' '}
              Premium business cards for professionals in {STORE_REGION.countryName}
            </span>
          </span>
        </p>
        <Link
          to="/contact"
          className="font-sans text-[10px] font-medium text-accent underline-offset-2 hover:underline sm:col-start-3 sm:justify-self-end sm:text-[11px]"
        >
          Elsewhere? Contact us
        </Link>
      </Container>
    </div>
  )
}

/** Prominent callout on cart / checkout — reinforces Cyprus delivery. */
export function StoreRegionBarCart() {
  return (
    <div className="rounded-2xl border border-accent/35 bg-gradient-to-br from-accent-subtle/90 via-surface to-bg p-[1px] shadow-[0_12px_32px_-16px_rgba(17,16,14,0.12)]">
      <div className="flex flex-col gap-3 rounded-[0.95rem] bg-surface/95 px-4 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-4">
        <div className="flex shrink-0 items-center justify-center rounded-xl bg-hero p-3 text-bg shadow-card sm:p-3.5">
          <PinIcon className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-base font-semibold text-ink sm:text-lg">
            Shipping to {STORE_REGION.countryName}
          </p>
          <p className="mt-1 font-sans text-sm leading-relaxed text-muted">
            {STORE_REGION.description}
          </p>
          <p className="mt-2 font-sans text-xs text-muted/90">{STORE_REGION.internationalNote}</p>
        </div>
      </div>
    </div>
  )
}
