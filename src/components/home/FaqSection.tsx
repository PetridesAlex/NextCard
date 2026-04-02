import { FAQ_ITEMS } from '@/data/faq'
import { Accordion } from '@/components/ui/Accordion'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function FaqSection() {
  const items = FAQ_ITEMS.map((f, i) => ({
    id: `faq-${i}`,
    question: f.q,
    answer: f.a,
  }))

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          subtitle="Everything you need to feel confident before you order."
        />
        <div className="mx-auto max-w-3xl">
          <Accordion items={items} />
        </div>
      </Container>
    </section>
  )
}
