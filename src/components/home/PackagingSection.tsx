import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'

export function PackagingSection() {
  return (
    <section className="border-y border-border/60 bg-surface/50 py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="aspect-[4/3] overflow-hidden rounded-3xl bg-bg shadow-card ring-1 ring-border"
          >
            <img
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80"
              alt="Premium parcel and presentation packaging"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Delivery
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Your NextCards, delivered to you
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-muted">
              Every order is fulfilled with the same care we put into the print itself — tracked
              shipping across Cyprus, a refined unboxing, and your cards protected until they are
              in your hands.
            </p>
            <ul className="mt-8 space-y-3 font-sans text-sm text-ink">
              <li className="flex gap-3">
                <span className="text-accent" aria-hidden>
                  ✓
                </span>
                <span>
                  <strong className="font-semibold text-ink">Shipped to your door</strong>
                  — tracked delivery so you know when your NextCards will arrive.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent" aria-hidden>
                  ✓
                </span>
                <span>
                  <strong className="font-semibold text-ink">Presentation-ready box</strong>
                  — rigid packaging, perfect for desks, gifts, or handing to a client.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent" aria-hidden>
                  ✓
                </span>
                <span>
                  <strong className="font-semibold text-ink">Protected in transit</strong>
                  — tissue-wrapped sets, outer mailer, and finish notes included.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
