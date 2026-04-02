import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function BulkCta() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-hero px-8 py-12 text-center text-bg sm:px-12"
        >
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Bulk & business orders
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-white/70">
            Teams, franchises, and events — we support variable data, department
            variants, and consolidated billing.
          </p>
          <Button
            to="/contact"
            variant="accent"
            className="mt-8"
          >
            Talk to us
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}
