import type { ReactNode } from 'react'

export function Container({
  children,
  className = '',
  narrow,
}: {
  children: ReactNode
  className?: string
  narrow?: boolean
}) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-6 lg:px-8 ${
        narrow ? 'max-w-4xl' : 'max-w-7xl'
      } ${className}`}
    >
      {children}
    </div>
  )
}
