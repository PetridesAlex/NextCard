import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const quotes: {
  name: string
  role: string
  org: string
  initials: string
  text: string
}[] = [
  {
    name: 'Sofia Chen',
    role: 'Principal',
    org: 'Studio North',
    initials: 'SC',
    text:
      'Stock weight and registration have been consistent across three separate runs. The tactility matches how we position the studio — quiet, deliberate, expensive in the right way.',
  },
  {
    name: 'David Okonkwo',
    role: 'Partner',
    org: 'Harbor & Row Properties',
    initials: 'DO',
    text:
      'Proof-to-press fidelity eliminated a class of surprises we used to accept as “print.” What we signed off on-screen is what arrived — that should be table stakes; here it actually is.',
  },
  {
    name: 'Elena Rossi',
    role: 'Creative Director',
    org: 'Velvet Room Salon',
    initials: 'ER',
    text:
      'Restraint without genericism. The layout system carries our identity clearly, and the finish reads as premium under both daylight and campaign photography.',
  },
]

function StarRow() {
  return (
    <div
      className="flex gap-0.5 text-accent"
      role="img"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="h-3.5 w-3.5 fill-current"
          viewBox="0 0 12 12"
        >
          <path d="M6 0l1.76 3.57L12 4.2 9.18 7.1 9.9 12 6 9.86 2.1 12 2.82 7.1 0 4.2l4.24-.63L6 0z" />
        </svg>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(184,149,106,0.08),transparent_55%)]"
        aria-hidden
      />
      <Container className="relative">
        <SectionHeading
          eyebrow="Client outcomes"
          title="Trusted where precision matters"
          subtitle="Short feedback from teams who treat cards as part of the brand system — not an afterthought."
        />
        <div className="grid auto-rows-fr gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {quotes.map((q, i) => (
            <motion.article
              key={q.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-32px' }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col rounded-3xl border border-border/90 bg-gradient-to-b from-bg via-bg to-bg/95 p-0 shadow-[0_1px_0_0_rgba(255,255,255,0.7)_inset,0_18px_48px_-28px_rgba(17,16,14,0.12)] ring-1 ring-white/80"
            >
              <div className="absolute left-0 top-8 h-[calc(100%-4rem)] w-1 rounded-full bg-gradient-to-b from-accent/70 via-accent/40 to-transparent opacity-90" />
              <div className="flex flex-1 flex-col pl-5 pr-6 pt-7 pb-8 sm:pl-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/25 via-accent/15 to-accent/5 font-nav text-[11px] font-bold tracking-[0.08em] text-ink shadow-sm ring-1 ring-accent/20"
                      aria-hidden
                    >
                      {q.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-nav text-sm font-semibold text-ink">{q.name}</p>
                      <p className="mt-0.5 font-nav text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                        {q.role}
                        <span className="font-normal text-muted/80"> · </span>
                        <span className="font-normal tracking-normal text-muted/90">{q.org}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <StarRow />
                    <span className="font-nav text-[10px] font-medium uppercase tracking-wider text-muted/80">
                      Verified order
                    </span>
                  </div>
                </div>

                <svg
                  className="mt-5 h-7 w-7 text-accent/35"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M10 10c-4 4-6 8.5-6 12.5 0 2.5 1.5 4.5 4 4.5 2.2 0 4-1.8 4-4 0-4-3-8-8-13zm14 0c-4 4-6 8.5-6 12.5 0 2.5 1.5 4.5 4 4.5 2.2 0 4-1.8 4-4 0-4-3-8-8-13z" />
                </svg>

                <blockquote className="mt-3">
                  <p className="font-sans text-[15px] leading-[1.65] text-ink/92 sm:text-[15.5px]">
                    {q.text}
                  </p>
                </blockquote>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
