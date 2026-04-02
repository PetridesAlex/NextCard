import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const finishes = [
  { name: 'Soft touch', desc: 'Velvet fingerprint resistance with deep blacks.' },
  { name: 'Gold foil', desc: 'Warm metallic highlights with tight registration.' },
  { name: 'Spot UV', desc: 'Sculptural gloss for logos and patterns.' },
  { name: 'Letterpress', desc: 'Tactile deboss for editorial gravitas.' },
]

export function LuxuryFinishes() {
  return (
    <section className="relative isolate overflow-hidden border-y border-border/70 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,#faf8f5_0%,#f3efe8_38%,#ebe4d9_72%,#e5ddd2_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_70%_at_20%_-10%,rgba(184,149,106,0.18),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_90%_100%,rgba(255,255,255,0.65),transparent_45%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-[15%] top-[20%] h-[min(55vw,380px)] w-[min(55vw,380px)] rounded-full bg-accent/15 blur-[72px] motion-safe:animate-[featured-aurora-a_20s_ease-in-out_infinite]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-[10%] bottom-[5%] h-[min(50vw,340px)] w-[min(50vw,340px)] rounded-full bg-[#c4a574]/20 blur-[80px] motion-safe:animate-[featured-aurora-b_24s_ease-in-out_infinite]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_0%,rgba(255,255,255,0.4)_45%,transparent_90%)] opacity-60"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(17,16,14,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(17,16,14,0.03)_1px,transparent_1px)] bg-[length:40px_40px] opacity-[0.7]"
        aria-hidden
      />
      <div
        className="featured-grain pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-multiply"
        aria-hidden
      />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Materials"
          title="Luxury print finishes"
          subtitle="Choose finishes that match your brand — from subtle matte to high-contrast gloss and foil."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {finishes.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border/80 bg-white/75 p-6 shadow-[0_12px_40px_-24px_rgba(17,16,14,0.12)] ring-1 ring-white/80 backdrop-blur-[2px] transition-shadow duration-300 hover:shadow-[0_20px_48px_-28px_rgba(17,16,14,0.14)]"
            >
              <p className="font-display text-lg font-medium text-ink">{f.name}</p>
              <p className="mt-2 font-sans text-sm text-muted">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
