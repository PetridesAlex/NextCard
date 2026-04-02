import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function DesignerCta() {
  return (
    <section className="border-t border-border bg-accent-subtle py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div className="max-w-lg">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Designer assistance
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
              Want a second pair of eyes?
            </h2>
            <p className="mt-3 font-sans text-sm text-muted">
              Our print specialists can refine hierarchy, bleed, and export settings — so your files arrive print-perfect.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Button to="/contact" variant="outline" className="border-ink/20 bg-surface">
              Book a quick review
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
