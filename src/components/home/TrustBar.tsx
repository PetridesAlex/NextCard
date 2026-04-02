import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'

const badges = [
  { label: 'FSC papers', tone: 'forest' as const },
  { label: 'Color-managed proofs', tone: 'slate' as const },
  { label: 'Secure Stripe checkout', tone: 'gold' as const },
  { label: 'Satisfaction guarantee', tone: 'wine' as const },
]

const toneClass: Record<(typeof badges)[number]['tone'], string> = {
  forest:
    'border-emerald-800/15 bg-gradient-to-b from-emerald-50/90 to-emerald-100/40 text-emerald-950 ring-emerald-800/10',
  slate:
    'border-slate-400/25 bg-gradient-to-b from-slate-50/95 to-slate-100/50 text-slate-800 ring-slate-400/15',
  gold:
    'border-accent/35 bg-gradient-to-b from-[#faf6f0] to-accent-subtle/70 text-ink ring-accent/20',
  wine:
    'border-rose-900/12 bg-gradient-to-b from-rose-50/80 to-amber-50/50 text-rose-950 ring-rose-900/8',
}

export function TrustBar() {
  return (
    <section className="relative overflow-hidden border-b border-border/70 py-8">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#faf8f5_0%,#f5efe6_50%,#faf8f5_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_100%_at_50%_0%,rgba(184,149,106,0.12),transparent_55%)]"
        aria-hidden
      />
      <Container className="relative">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {badges.map((b, i) => (
            <motion.span
              key={b.label}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`inline-flex items-center rounded-full border px-4 py-2 font-nav text-[13px] font-semibold tracking-wide shadow-[0_2px_12px_-4px_rgba(17,16,14,0.08)] ring-1 ring-inset ring-white/60 ${toneClass[b.tone]}`}
            >
              {b.label}
            </motion.span>
          ))}
        </div>
      </Container>
    </section>
  )
}
