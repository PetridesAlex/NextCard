import { Link } from 'react-router-dom'

/**
 * NextCard wordmark — Space Grotesk (`font-logo`) for a clean tech-forward mark.
 */
export function Logo({
  variant = 'dark',
  className = '',
  as: Wrapper = 'span',
}: {
  variant?: 'dark' | 'light'
  className?: string
  as?: 'span' | 'div'
}) {
  return (
    <Wrapper
      className={`font-logo inline-flex items-baseline gap-0 tracking-[-0.04em] ${className}`}
    >
      <span
        className={`font-semibold ${variant === 'light' ? 'text-white' : 'text-ink'}`}
      >
        Next
      </span>
      <span className="font-bold text-accent">Card</span>
    </Wrapper>
  )
}

export function LogoLink({
  variant = 'dark',
  className = '',
}: {
  variant?: 'dark' | 'light'
  className?: string
}) {
  return (
    <Link
      to="/"
      className={`font-logo inline-flex items-baseline transition-opacity hover:opacity-90 ${className}`}
      aria-label="NextCard home"
    >
      <Logo variant={variant} className="text-lg sm:text-xl" />
    </Link>
  )
}
