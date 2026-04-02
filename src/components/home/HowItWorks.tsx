import { motion, useReducedMotion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const steps = [
  {
    step: '01',
    title: 'Choose a collection',
    body: 'Pick a foundation that matches your industry and vibe — minimal, luxe, bold, or smart.',
  },
  {
    step: '02',
    title: 'Customize live',
    body: 'Edit details, typography, and finishes while watching a live preview update instantly.',
  },
  {
    step: '03',
    title: 'Checkout securely',
    body: 'Pay with Stripe in seconds. We proof, print, and ship — tracked to your door.',
  },
]

function IconCollection({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path strokeWidth={1.5} strokeLinecap="round" d="M4 7h16M4 12h10M4 17h16" />
      <rect x="14" y="10" width="6" height="5" rx="1" strokeWidth={1.5} />
    </svg>
  )
}

function IconCustomize({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path strokeWidth={1.5} strokeLinecap="round" d="M4 8h2M10 8h10M4 16h10M18 16h2" />
      <circle cx="7" cy="8" r="2" strokeWidth={1.5} />
      <circle cx="12" cy="16" r="2" strokeWidth={1.5} />
    </svg>
  )
}

function IconSecure({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path
        strokeWidth={1.5}
        strokeLinejoin="round"
        d="M12 3l8 4v5c0 5-3.5 9-8 10-4.5-1-8-5-8-10V7l8-4z"
      />
      <path strokeWidth={1.5} strokeLinecap="round" d="M9 12l2 2 4-4" />
    </svg>
  )
}

const icons = [IconCollection, IconCustomize, IconSecure]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.06 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 380, damping: 28 },
  },
}

export function HowItWorks() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-bg py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[min(60%,480px)] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(184,149,106,0.06),transparent_65%)]"
        aria-hidden
      />
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Three simple steps"
          subtitle="From zero to unforgettable — without the print-shop headache."
        />

        <motion.div
          className="relative mt-4 md:mt-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Animated connector — desktop */}
          <div
            className="absolute left-[12%] right-[12%] top-[52px] hidden h-[2px] overflow-hidden rounded-full md:block"
            aria-hidden
          >
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-accent/20 via-accent/60 to-accent/20"
              initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={reduceMotion ? {} : { scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="relative grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
            {steps.map((s, i) => {
              const Icon = icons[i]!
              return (
                <motion.article
                  key={s.step}
                  variants={cardVariants}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -6,
                          transition: { type: 'spring', stiffness: 400, damping: 22 },
                        }
                  }
                  className="group relative"
                >
                  <div
                    className="relative h-full rounded-2xl border border-border/80 bg-gradient-to-b from-white to-bg p-8 pt-9 shadow-[0_4px_24px_-8px_rgba(17,16,14,0.08)] ring-1 ring-white/60 transition-shadow duration-300 group-hover:border-accent/25 group-hover:shadow-[0_20px_48px_-16px_rgba(17,16,14,0.12)]"
                  >
                    {/* Step index — animated ring */}
                    <motion.div
                      className="mb-6 flex items-center gap-4"
                      initial={false}
                    >
                      <div className="relative">
                        <motion.div
                          className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-accent/30 to-transparent opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
                          aria-hidden
                        />
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ink to-[#1a1815] text-bg shadow-lg ring-2 ring-white/10">
                          <Icon className="h-7 w-7" />
                        </div>
                      </div>
                      <motion.span
                        className="font-logo text-sm font-bold tabular-nums text-accent"
                        initial={reduceMotion ? {} : { opacity: 0.5, scale: 0.92 }}
                        whileInView={reduceMotion ? {} : { opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1, type: 'spring', stiffness: 400 }}
                      >
                        {s.step}
                      </motion.span>
                    </motion.div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-muted">{s.body}</p>

                    {/* Bottom accent line on hover */}
                    <div className="mt-6 h-px w-0 bg-gradient-to-r from-accent to-accent/30 transition-all duration-500 ease-out group-hover:w-full" />
                  </div>
                </motion.article>
              )
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
