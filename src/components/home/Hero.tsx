import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero text-bg">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(184,149,106,0.18),transparent)]" />
      <Container className="relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-accent"
          >
            The next chapter of business cards
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem]"
          >
            Business cards that actually make an impression.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-6 font-sans text-lg leading-relaxed text-white/75"
          >
            Design premium cards online — luxury stocks, modern finishes, and a
            live preview that makes customization feel effortless.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button to="/customize/minimal-arc" variant="accent">
              Design your card
            </Button>
            <Button to="/shop" variant="heroOutline">
              Shop premium cards
            </Button>
          </motion.div>
          <p className="mt-8 font-sans text-sm text-white/50">
            Trusted by founders, studios, and hospitality brands in 40+ countries.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/3] w-full rounded-[2rem] bg-gradient-to-br from-white/10 to-white/[0.02] p-1 shadow-soft ring-1 ring-white/10">
            <div className="flex h-full flex-col justify-between rounded-[1.85rem] bg-gradient-to-br from-[#2a2622] to-[#0d0c0a] p-8 sm:p-10">
              <div className="flex justify-between gap-4">
                <div>
                  <p className="font-logo text-xl font-semibold text-white">NextCard</p>
                  <p className="mt-1 font-sans text-sm text-white/55">
                    Creative Director
                  </p>
                </div>
                <div className="h-12 w-12 rounded-full bg-accent/30 ring-2 ring-accent/50" />
              </div>
              <div className="mt-12 space-y-2">
                <p className="font-sans text-xs uppercase tracking-widest text-white/40">
                  Preview
                </p>
                <p className="font-display text-2xl text-white/95">Alex Morgan</p>
                <p className="font-sans text-sm text-accent">hello@nextcard.cy</p>
              </div>
              <div className="mt-8 flex gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-xs text-white/80">
                  Soft touch
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-xs text-white/80">
                  32pt
                </span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-4 hidden h-28 w-44 rotate-6 rounded-xl bg-surface shadow-card ring-1 ring-border sm:block" />
        </motion.div>
      </Container>
    </section>
  )
}
