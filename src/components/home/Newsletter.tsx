import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export function Newsletter() {
  const [email, setEmail] = useState('')

  return (
    <section className="border-t border-border bg-bg py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-8 text-center shadow-card sm:p-12"
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Newsletter
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
            Field notes for modern brands
          </h2>
          <p className="mt-3 font-sans text-sm text-muted">
            Coming soon — drop your email and we will notify you when we launch
            essays, print tips, and limited drops.
          </p>
          <form
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch"
            onSubmit={(e) => {
              e.preventDefault()
              setEmail('')
            }}
          >
            <Input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email for newsletter"
              className="sm:flex-1"
            />
            <Button type="submit" variant="accent" className="sm:flex-initial sm:px-8">
              Notify me
            </Button>
          </form>
        </motion.div>
      </Container>
    </section>
  )
}
