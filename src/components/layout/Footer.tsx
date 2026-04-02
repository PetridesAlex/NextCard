import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { Container } from '@/components/ui/Container'

const cols = [
  {
    title: 'Shop',
    links: [
      { to: '/shop', label: 'All collections' },
      { to: '/shop', label: 'Premium finishes' },
      { to: '/shop', label: 'NFC cards' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
      { to: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Support',
    links: [
      { to: '/contact', label: 'Shipping' },
      { to: '/faq', label: 'Returns' },
      { to: '/contact', label: 'Bulk orders' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-hero text-bg">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="text-2xl">
              <Logo variant="light" />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              Premium custom business cards for modern brands — designed online,
              printed with obsession, delivered ready to impress.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-white/75 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NextCard. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="cursor-default">Instagram</span>
            <span className="cursor-default">LinkedIn</span>
            <span className="cursor-default">Pinterest</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
