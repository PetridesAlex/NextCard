import type { ComponentProps, ReactNode } from 'react'

export function Input({
  className = '',
  ...props
}: ComponentProps<'input'>) {
  return (
    <input
      className={`w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm text-ink placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25 ${className}`}
      {...props}
    />
  )
}

export function Textarea({
  className = '',
  ...props
}: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={`min-h-[120px] w-full resize-y rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm text-ink placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25 ${className}`}
      {...props}
    />
  )
}

export function Label({
  children,
  htmlFor,
  className = '',
}: {
  children: ReactNode
  htmlFor?: string
  className?: string
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={`mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-muted ${className}`}
    >
      {children}
    </label>
  )
}
