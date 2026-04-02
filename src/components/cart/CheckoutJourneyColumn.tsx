import type { ReactNode } from 'react'

/**
 * Premium checkout “column” — layered depth, soft 3D stack, step labels for the buy flow.
 */
export function CheckoutJourneyColumn({ children }: { children: ReactNode }) {
  return (
    <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:overflow-x-hidden lg:pb-6 [scrollbar-gutter:stable]">
      <div className="relative mx-auto w-full max-w-md [perspective:1600px] lg:max-w-none">
        {/* Ambient glow behind stack */}
        <div
          className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_50%_0%,rgba(184,149,106,0.22),transparent_55%)] opacity-90"
          aria-hidden
        />
        {/* Rear plate — depth */}
        <div
          className="pointer-events-none absolute inset-x-6 top-10 bottom-0 translate-y-2.5 rounded-[1.85rem] bg-ink/[0.07] shadow-[inset_0_2px_8px_rgba(0,0,0,0.06)]"
          aria-hidden
        />
        {/* Mid plate */}
        <div
          className="pointer-events-none absolute inset-x-3 top-4 bottom-0 translate-y-1.5 rounded-[1.9rem] border border-white/40 bg-gradient-to-b from-white/50 to-transparent shadow-lg"
          aria-hidden
        />

        {/* Front card */}
        <div className="relative rounded-[1.75rem] border border-white/90 bg-gradient-to-b from-white via-surface to-[#f3efe8] p-[1px] shadow-[0_28px_56px_-16px_rgba(17,16,14,0.22),0_12px_24px_-10px_rgba(17,16,14,0.12),inset_0_1px_0_0_rgba(255,255,255,1),inset_0_-1px_0_0_rgba(17,16,14,0.04)]">
          <div className="rounded-[1.65rem] bg-gradient-to-br from-white/95 via-surface to-bg/90 p-6 sm:p-7">
            {children}
          </div>
        </div>
      </div>
    </aside>
  )
}

export function CheckoutStepBlock({
  step,
  title,
  subtitle,
  children,
}: {
  step: number
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section className="relative">
      <div className="mb-4 flex items-start gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-ink to-[#2a2825] font-display text-sm font-bold text-bg shadow-[0_4px_12px_rgba(17,16,14,0.25),inset_0_1px_0_rgba(255,255,255,0.12)]"
          aria-hidden
        >
          {step}
        </span>
        <div className="min-w-0 pt-0.5">
          <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-0.5 font-sans text-xs text-muted">{subtitle}</p>
          ) : null}
        </div>
      </div>
      <div className="rounded-2xl border border-border/80 bg-bg/60 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),inset_0_-2px_8px_rgba(17,16,14,0.04)] backdrop-blur-[2px] sm:p-5">
        {children}
      </div>
    </section>
  )
}

export function CheckoutTotalBar({
  label,
  amount,
  highlight,
  tone = 'default',
}: {
  label: string
  amount: string
  highlight?: boolean
  tone?: 'default' | 'discount'
}) {
  const isDiscount = tone === 'discount'
  return (
    <div
      className={`flex items-center justify-between gap-4 rounded-2xl px-4 py-3 font-sans text-sm ${
        highlight
          ? 'bg-gradient-to-r from-accent-subtle/90 via-accent-subtle/50 to-transparent text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]'
          : isDiscount
            ? 'bg-white/40 text-ink/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]'
            : 'text-muted'
      }`}
    >
      <span
        className={
          highlight || isDiscount ? 'font-semibold text-ink' : 'text-muted'
        }
      >
        {label}
      </span>
      <span
        className={`tabular-nums ${
          highlight
            ? 'font-display text-xl font-semibold text-ink'
            : isDiscount
              ? 'font-semibold text-accent'
              : 'font-semibold text-ink'
        }`}
      >
        {amount}
      </span>
    </div>
  )
}
