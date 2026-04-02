import type { CollectionId } from '@/types/product'
import { COLLECTIONS } from '@/data/products'

export function CollectionFilter({
  active,
  onChange,
}: {
  active: CollectionId | 'all'
  onChange: (id: CollectionId | 'all') => void
}) {
  const all: { id: CollectionId | 'all'; label: string }[] = [
    { id: 'all', label: 'All' },
    ...COLLECTIONS.map((c) => ({ id: c.id, label: c.label })),
  ]

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Collections">
      {all.map((c) => {
        const isActive = active === c.id
        return (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(c.id)}
            className={`rounded-full px-4 py-2 font-sans text-sm font-medium transition ${
              isActive
                ? 'bg-ink text-bg shadow-card'
                : 'bg-surface text-muted ring-1 ring-border hover:text-ink'
            }`}
          >
            {c.label}
          </button>
        )
      })}
    </div>
  )
}
