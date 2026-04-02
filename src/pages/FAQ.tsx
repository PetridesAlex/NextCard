import { FAQ_ITEMS } from '@/data/faq'
import { Accordion } from '@/components/ui/Accordion'
import { Container } from '@/components/ui/Container'

export function FAQ() {
  const items = FAQ_ITEMS.map((f, i) => ({
    id: `faq-page-${i}`,
    question: f.q,
    answer: f.a,
  }))

  return (
    <div className="bg-bg py-16 sm:py-24">
      <Container narrow>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          FAQ
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
          Frequently asked questions
        </h1>
        <p className="mt-4 font-sans leading-relaxed text-muted">
          Everything you need to feel confident before you order.
        </p>
        <div className="mt-12">
          <Accordion items={items} />
        </div>
      </Container>
    </div>
  )
}
