import type { ReactNode } from 'react'

export function Section({
  id,
  children,
  className = '',
  night = false,
}: {
  id?: string
  children: ReactNode
  className?: string
  night?: boolean
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 ${night ? 'text-cream' : ''} ${className}`}
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl">{children}</div>
    </section>
  )
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-center text-[0.72rem] font-medium uppercase tracking-[0.32em] text-gold-muted">
      {children}
    </p>
  )
}

export function Title({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-center text-4xl font-medium leading-tight text-burgundy sm:text-5xl ${className}`}>
      {children}
    </h2>
  )
}
