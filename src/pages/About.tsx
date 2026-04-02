import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function About() {
  return (
    <div className="bg-bg py-16 sm:py-24">
      <Container narrow>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          About
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
          Print, elevated for the screen-first era
        </h1>
        <p className="mt-6 font-sans text-lg leading-relaxed text-muted">
          NextCard exists because business cards should feel as intentional as a
          website, a deck, or a handshake. We combine obsessive material sourcing with a
          customization experience that is fast, visual, and calm.
        </p>
        <p className="mt-6 font-sans leading-relaxed text-muted">
          Our team partners with independent mills and finish houses to offer stocks and
          treatments you will not find in generic print portals — then we guide your files
          so the result matches what you approved on screen.
        </p>
        <div className="mt-12 rounded-3xl border border-border bg-surface p-8 sm:p-12">
          <h2 className="font-display text-2xl font-semibold text-ink">Values</h2>
          <ul className="mt-6 space-y-4 font-sans text-muted">
            <li>
              <strong className="text-ink">Clarity:</strong> typography and margins tuned
              for real-world reading — not just mockups.
            </li>
            <li>
              <strong className="text-ink">Craft:</strong> finishes you can feel, blacks
              that stay rich, foils that register clean.
            </li>
            <li>
              <strong className="text-ink">Care:</strong> human review on files that look
              risky — before ink hits paper.
            </li>
          </ul>
        </div>
        <Button to="/shop" variant="accent" className="mt-12">
          Explore collections
        </Button>
      </Container>
    </div>
  )
}
