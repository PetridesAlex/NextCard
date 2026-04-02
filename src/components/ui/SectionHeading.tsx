import type { ReactNode } from 'react'

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'default',
}: {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  /** `dark` — light copy for on dark / high-contrast hero sections */
  tone?: 'default' | 'dark'
}) {
  const isDark = tone === 'dark'

  return (
    <div
      className={`mb-12 max-w-2xl space-y-3 ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow ? (
        <p
          className={`font-nav text-[11px] font-semibold uppercase tracking-[0.28em] ${
            isDark ? 'text-cyan-300/90' : 'text-accent'
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
          isDark
            ? 'bg-gradient-to-br from-white via-cyan-50 to-violet-200 bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(34,211,238,0.2)]'
            : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`font-sans text-base leading-relaxed ${
            isDark ? 'text-zinc-400' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
