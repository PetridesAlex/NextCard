import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LogoLink } from '@/components/brand/Logo'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { StoreRegionBarHeader } from '@/components/layout/StoreRegionBar'

const nav = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const { itemCount } = useCart()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      <StoreRegionBarHeader />
      <div
        className={`border-b transition-[box-shadow,border-color,background-color] duration-300 ${
          scrolled
            ? 'border-border bg-bg/92 shadow-[0_14px_44px_-18px_rgba(17,16,14,0.18)] backdrop-blur-xl backdrop-saturate-150'
            : 'border-border/60 bg-gradient-to-b from-bg/90 via-bg/82 to-bg/75 backdrop-blur-xl backdrop-saturate-150'
        }`}
      >
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <LogoLink />

          <nav
            className="hidden items-center gap-0.5 rounded-full border border-border/90 bg-surface/50 p-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.65),0_6px_28px_-14px_rgba(17,16,14,0.12)] backdrop-blur-md md:flex"
            aria-label="Main"
          >
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="group relative block rounded-full px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="header-nav-active"
                        className="absolute inset-0 z-0 rounded-full bg-gradient-to-b from-accent/30 to-accent/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)] ring-1 ring-accent/40"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      />
                    ) : null}
                    <span
                      className={`relative z-10 font-nav text-[13px] font-semibold tracking-[0.05em] transition-colors duration-200 ${
                        isActive ? 'text-ink' : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/cart"
              className="font-nav relative rounded-full p-2 text-ink transition hover:bg-surface/80 hover:shadow-sm active:scale-[0.98]"
              aria-label={`Cart${itemCount ? `, ${itemCount} items` : ''}`}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {itemCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 font-nav text-[10px] font-bold text-bg">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              ) : null}
            </Link>

            <Button
              to="/shop"
              variant="primary"
              className="hidden rounded-lg px-5 py-2.5 font-nav text-sm font-semibold tracking-wide text-bg shadow-[0_4px_14px_-4px_rgba(17,16,14,0.22)] ring-1 ring-ink/10 transition-all duration-200 hover:!bg-gradient-to-b hover:!from-[#e8d6be] hover:!via-[#d4b896] hover:!to-[#b8956a] hover:!text-ink hover:!ring-[#c9a876]/55 hover:!shadow-[0_10px_32px_-8px_rgba(184,149,106,0.55)] sm:inline-flex"
            >
              Design your card
            </Button>

            <button
              type="button"
              className="inline-flex rounded-full p-2 text-ink transition hover:bg-surface/80 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="sr-only">Menu</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border/80 bg-gradient-to-b from-bg to-bg/95 shadow-[0_24px_48px_-28px_rgba(17,16,14,0.2)] md:hidden"
          >
            <Container className="flex flex-col gap-2 py-5">
              {nav.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `font-nav block rounded-2xl border px-4 py-3.5 text-[15px] font-semibold tracking-wide transition ${
                        isActive
                          ? 'border-accent/40 bg-accent/15 text-ink shadow-sm ring-1 ring-accent/25'
                          : 'border-transparent text-ink hover:border-border hover:bg-surface'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.2 }}
              >
                <Button
                  to="/shop"
                  variant="primary"
                  className="mt-1 w-full rounded-lg font-nav font-semibold tracking-wide text-bg shadow-[0_4px_14px_-4px_rgba(17,16,14,0.2)] ring-1 ring-ink/10 transition-all duration-200 hover:!bg-gradient-to-b hover:!from-[#e8d6be] hover:!via-[#d4b896] hover:!to-[#b8956a] hover:!text-ink hover:!ring-[#c9a876]/55 hover:!shadow-[0_10px_32px_-8px_rgba(184,149,106,0.55)]"
                  onClick={() => setOpen(false)}
                >
                  Design your card
                </Button>
              </motion.div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
