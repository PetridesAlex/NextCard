import { Link } from 'react-router-dom'
import type { ComponentProps, MouseEventHandler, ReactNode } from 'react'

const base =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'

const variants = {
  primary:
    'bg-ink text-bg shadow-card hover:bg-ink/90 focus-visible:outline-ink',
  accent:
    'bg-accent text-ink shadow-soft hover:bg-accent/90 focus-visible:outline-accent',
  outline:
    'border border-border bg-surface text-ink hover:border-ink/30 hover:bg-bg focus-visible:outline-ink',
  ghost: 'text-ink hover:bg-bg focus-visible:outline-ink',
  dark: 'bg-hero text-bg hover:bg-hero/90 focus-visible:outline-hero',
  /** For CTAs on dark sections (hero, dark footer) — avoids text-ink vs text-bg cascade clashes */
  heroOutline:
    'border border-white/50 bg-white/10 text-white shadow-sm backdrop-blur-sm hover:border-white/80 hover:bg-white/20 focus-visible:outline-white',
  heroGhost:
    'border border-transparent text-white hover:bg-white/15 focus-visible:outline-white',
} as const

export type ButtonVariant = keyof typeof variants

export type ButtonProps = {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
  to?: string
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
} & Omit<ComponentProps<'button'>, 'className' | 'onClick'>

export function Button({
  variant = 'primary',
  className = '',
  children,
  to,
  href,
  type = 'button',
  onClick,
  ...props
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        target="_blank"
        rel="noreferrer noopener"
        onClick={onClick}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={cls} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
