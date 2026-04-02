import { motion } from 'framer-motion'
import { getProductBySlug } from '@/data/products'
import { ProductCard } from '@/components/shop/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'

const FEATURED_CURATED: {
  slug: string
  categoryLabel: string
  badge: string
  premiumCopy: string
}[] = [
  {
    slug: 'minimal-arc',
    categoryLabel: 'Individuals',
    badge: 'Signature',
    premiumCopy: 'Quiet restraint',
  },
  {
    slug: 'vertex-corporate',
    categoryLabel: 'Business & teams',
    badge: 'Boardroom',
    premiumCopy: 'Enterprise clarity',
  },
  {
    slug: 'spectrum-studio',
    categoryLabel: 'Entrepreneurs',
    badge: 'Studio',
    premiumCopy: 'Pitch-ready presence',
  },
  {
    slug: 'table-restaurant',
    categoryLabel: 'Restaurants & cafés',
    badge: 'Hospitality',
    premiumCopy: 'Warm hospitality',
  },
  {
    slug: 'landmark-estate',
    categoryLabel: 'Real estate',
    badge: 'Portfolio',
    premiumCopy: 'Trustworthy presence',
  },
  {
    slug: 'velvet-beauty',
    categoryLabel: 'Beauty & salons',
    badge: 'Atelier',
    premiumCopy: 'Soft-touch luxury',
  },
  {
    slug: 'pulse-nfc',
    categoryLabel: 'Tech & startups',
    badge: 'NFC',
    premiumCopy: 'Tap-ready precision',
  },
  {
    slug: 'noir-luxe',
    categoryLabel: 'Luxury brands',
    badge: 'Maison',
    premiumCopy: 'Silent couture',
  },
]

const featured = FEATURED_CURATED.flatMap((entry) => {
  const product = getProductBySlug(entry.slug)
  return product
    ? [
        {
          product,
          categoryLabel: entry.categoryLabel,
          badge: entry.badge,
          premiumCopy: entry.premiumCopy,
        },
      ]
    : []
})

const cardShellClass =
  'border-border/90 bg-white shadow-[0_24px_64px_-32px_rgba(17,16,14,0.12),0_0_0_1px_rgba(17,16,14,0.04)] ring-1 ring-white/90'

export function FeaturedProducts() {
  return (
    <section className="relative isolate overflow-hidden border-y border-border/60 bg-bg py-24 sm:py-36">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#fdfcfa_0%,#f7f4ef_45%,#f3efe8_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(184,149,106,0.14),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_60%,rgba(255,255,255,0.85),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-[10%] top-[15%] h-[min(70vw,420px)] w-[min(70vw,420px)] rounded-full bg-accent/12 blur-[90px] motion-safe:animate-[featured-aurora-a_24s_ease-in-out_infinite]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-[8%] bottom-[10%] h-[min(65vw,380px)] w-[min(65vw,380px)] rounded-full bg-[#e8e0d4]/90 blur-[80px] motion-safe:animate-[featured-aurora-b_28s_ease-in-out_infinite]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(40vh,360px)] overflow-hidden [perspective:900px]"
        aria-hidden
      >
        <div
          className="absolute inset-x-[-30%] bottom-0 h-[200%] origin-bottom scale-x-110 transform-gpu border-t border-border/40 bg-[linear-gradient(rgba(17,16,14,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(17,16,14,0.03)_1px,transparent_1px)] bg-[length:48px_48px] [transform:rotateX(58deg)] [mask-image:linear-gradient(to_top,rgba(0,0,0,0.35),transparent)]"
        />
      </div>
      <div
        className="featured-grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-[#ebe6dd]/30"
        aria-hidden
      />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Featured"
          title="Cards for how you work"
          subtitle="Browse by the role or industry you identify with — freelancers, companies, founders, hospitality, and more. Every template stays print-safe and legible."
        />
        <div
          className="grid gap-8 sm:grid-cols-2 sm:gap-9 lg:grid-cols-4 lg:gap-8"
          style={{ perspective: 1600 }}
        >
          {featured.map(({ product, categoryLabel, badge, premiumCopy }, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 36, rotateX: 14 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
              whileHover={{
                rotateX: -7,
                rotateY: 3,
                y: -14,
                z: 40,
                transition: { duration: 0.38, ease: [0.2, 0.8, 0.2, 1] },
              }}
              className="transform-gpu will-change-transform"
            >
              <ProductCard
                product={product}
                categoryLabel={categoryLabel}
                badge={badge}
                premiumCopy={premiumCopy}
                className={`${cardShellClass} transition-shadow duration-300 group-hover:shadow-[0_36px_72px_-28px_rgba(17,16,14,0.18),0_12px_32px_-16px_rgba(184,149,106,0.12)]`}
              />
            </motion.div>
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <Button
            to="/shop"
            variant="outline"
            className="font-nav border-border bg-white px-8 py-3 text-sm font-semibold tracking-wide shadow-sm transition hover:border-accent/40 hover:bg-accent-subtle/50 hover:shadow-md"
          >
            View all collections
          </Button>
        </div>
      </Container>
    </section>
  )
}
