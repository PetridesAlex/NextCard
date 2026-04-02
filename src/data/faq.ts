export interface FaqItem {
  q: string
  a: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'How long does production take?',
    a: 'Most orders print within 3–5 business days after proof approval. Rush options are available at checkout for time-sensitive launches.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes — we ship to many countries with tracked carriers. Duties and taxes may apply depending on destination.',
  },
  {
    q: 'Can I match my exact brand colors?',
    a: 'Absolutely. Upload vector logos and Pantone references where possible. We provide a digital proof before printing.',
  },
  {
    q: 'What file formats do you accept?',
    a: 'PDF, AI, and SVG are ideal. High-resolution PNG works for simpler layouts. Our team can assist with file prep.',
  },
  {
    q: 'Can I order multiple names or titles?',
    a: 'Yes — team packs and variable data orders are supported. Contact us for enterprise pricing on large teams.',
  },
  {
    q: 'What if something arrives damaged?',
    a: 'We stand behind every order. Reach out within 7 days with photos and we will reprint or refund eligible issues.',
  },
]
