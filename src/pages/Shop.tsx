import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { PRODUCTS } from '@/data/products'
import type { CollectionId } from '@/types/product'
import type { ShopAudience } from '@/types/product'
import { ProductCard } from '@/components/shop/ProductCard'
import { ShopSidebar } from '@/components/shop/ShopSidebar'
import { Container } from '@/components/ui/Container'

export function Shop() {
  const [audience, setAudience] = useState<ShopAudience | 'all'>('all')
  const [collection, setCollection] = useState<CollectionId | 'all'>('all')

  const list = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const okAudience =
        audience === 'all' || p.audiences.includes(audience)
      const okCollection =
        collection === 'all' || p.collectionId === collection
      return okAudience && okCollection
    })
  }, [audience, collection])

  return (
    <div className="relative overflow-hidden pb-20 pt-8 sm:pb-28 sm:pt-10">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-br from-[#fbf8f3] via-[#efe6dc] to-[#d9e8e4]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#c4a574]/[0.14] via-transparent to-[#7a9e9a]/[0.12]" />
        <div
          className="absolute -left-[18%] -top-[8%] h-[min(85vw,560px)] w-[min(85vw,560px)] rounded-full bg-[radial-gradient(circle_at_40%_40%,rgb(184_149_106/0.45)_0%,transparent_68%)] blur-3xl motion-safe:animate-[shop-blob-a_22s_ease-in-out_infinite]"
        />
        <div
          className="absolute -right-[12%] top-[12%] h-[min(75vw,500px)] w-[min(75vw,500px)] rounded-full bg-[radial-gradient(circle_at_60%_50%,rgb(122_158_154/0.38)_0%,transparent_70%)] blur-3xl motion-safe:animate-[shop-blob-b_28s_ease-in-out_infinite]"
        />
        <div
          className="absolute bottom-[-8%] left-[22%] h-[min(65vw,440px)] w-[min(65vw,440px)] rounded-full bg-[radial-gradient(circle_at_50%_40%,rgb(196_150_168/0.32)_0%,transparent_72%)] blur-3xl motion-safe:animate-[shop-blob-c_25s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(17_16_14/0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17_16_14/0.035)_1px,transparent_1px)] bg-[length:52px_52px] opacity-[0.65]" />
      </div>
      <Container className="relative z-10">
        {/* Compact intro — products get priority */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-10 max-w-3xl lg:mb-12"
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Shop
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Find your NextCards
          </h1>
          <p className="mt-3 font-sans text-base leading-relaxed text-muted sm:text-lg">
            Pick who you are ordering for, then explore large previews — every template is
            print-safe, legible, and built to convert handshakes into follow-ups.
          </p>
        </motion.div>

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12 xl:gap-14">
          <div className="w-full shrink-0 lg:w-[min(100%,280px)] xl:w-[300px]">
            <ShopSidebar
              audience={audience}
              onAudienceChange={setAudience}
              collection={collection}
              onCollectionChange={setCollection}
            />
          </div>

          <div className="min-w-0 flex-1">
            <motion.div
              key={`${audience}-${collection}-${list.length}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid gap-8 sm:gap-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
            >
              {list.map((p) => (
                <ProductCard key={p.id} product={p} layout="shop" />
              ))}
            </motion.div>
            {list.length === 0 ? (
              <p className="mt-16 rounded-2xl border border-dashed border-border bg-surface/80 py-16 text-center font-sans text-muted">
                No cards match these filters — try{' '}
                <button
                  type="button"
                  className="font-semibold text-accent underline-offset-2 hover:underline"
                  onClick={() => {
                    setAudience('all')
                    setCollection('all')
                  }}
                >
                  clearing filters
                </button>
                .
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </div>
  )
}
