import type { CollectionId } from '@/types/product'
import type { ShopAudience } from '@/types/product'
import { COLLECTIONS, PRODUCTS } from '@/data/products'

const AUDIENCE_FILTERS: {
  id: ShopAudience | 'all'
  label: string
  description: string
}[] = [
  {
    id: 'all',
    label: 'All products',
    description: 'See every style in one place',
  },
  {
    id: 'individual',
    label: 'Individual',
    description: 'Personal brand & freelancers',
  },
  {
    id: 'corporate',
    label: 'Corporate',
    description: 'Teams, firms & enterprise',
  },
  {
    id: 'entrepreneur',
    label: 'Entrepreneur',
    description: 'Founders, startups & creators',
  },
]

function countForAudience(audience: ShopAudience | 'all'): number {
  if (audience === 'all') return PRODUCTS.length
  return PRODUCTS.filter((p) => p.audiences.includes(audience)).length
}

export function ShopSidebar({
  audience,
  onAudienceChange,
  collection,
  onCollectionChange,
}: {
  audience: ShopAudience | 'all'
  onAudienceChange: (a: ShopAudience | 'all') => void
  collection: CollectionId | 'all'
  onCollectionChange: (c: CollectionId | 'all') => void
}) {
  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="space-y-8 rounded-3xl border border-border bg-surface p-6 shadow-[0_8px_40px_-12px_rgba(17,16,14,0.08)] ring-1 ring-white/80">
        <div>
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
            Shop by you
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-ink">Who are you ordering for?</p>
          <p className="mt-2 font-sans text-xs leading-relaxed text-muted">
            Filter by the role that fits you — we will show designs that match.
          </p>
          <ul className="mt-5 space-y-2" role="list">
            {AUDIENCE_FILTERS.map((item) => {
              const active = audience === item.id
              const count = countForAudience(item.id)
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onAudienceChange(item.id)}
                    className={`flex w-full flex-col rounded-2xl border px-4 py-3 text-left transition ${
                      active
                        ? 'border-accent/50 bg-accent-subtle/80 shadow-sm ring-1 ring-accent/25'
                        : 'border-transparent bg-bg/60 hover:border-border hover:bg-bg'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-sans text-sm font-semibold text-ink">{item.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-sans text-[11px] font-medium tabular-nums ${
                          active ? 'bg-ink text-bg' : 'bg-border/80 text-muted'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                    <span className="mt-0.5 font-sans text-[11px] leading-snug text-muted">
                      {item.description}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="border-t border-border pt-6">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
            Print style
          </p>
          <p className="mt-1 font-display text-base font-semibold text-ink">Collection</p>
          <label className="sr-only" htmlFor="shop-collection">
            Filter by collection
          </label>
          <select
            id="shop-collection"
            value={collection}
            onChange={(e) => {
              const v = e.target.value
              onCollectionChange(v === 'all' ? 'all' : (v as CollectionId))
            }}
            className="mt-3 w-full cursor-pointer rounded-xl border border-border bg-bg px-4 py-3 font-sans text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
          >
            <option value="all">All collections</option>
            {COLLECTIONS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </aside>
  )
}
