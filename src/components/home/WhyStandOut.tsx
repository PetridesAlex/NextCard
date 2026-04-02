import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const points = [
  {
    title: 'Why our cards stand out',
    body: 'We obsess over stock weight, ink holdout, and finish chemistry — so your first impression feels expensive, not “printed online.”',
  },
  {
    title: 'Made for modern professionals',
    body: 'Templates tuned for real-world use: legible type, smart hierarchy, and layouts that look as good in hand as they do on screen.',
  },
  {
    title: 'Perfect for brands that want to be remembered',
    body: 'Whether you are launching, scaling, or refining — your card should signal intent. We make that easy without design degree drama.',
  },
]

export function WhyStandOut() {
  return (
    <section className="bg-bg py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Philosophy"
          title="Luxury print, zero pretension"
          subtitle="Premium is not a louder logo — it is better materials, clearer type, and a calmer experience from browse to mailbox."
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-surface p-8 shadow-card"
            >
              <h3 className="font-display text-xl font-semibold text-ink">{p.title}</h3>
              <p className="mt-4 font-sans text-sm leading-relaxed text-muted">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
