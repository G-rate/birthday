import { useMemo } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type PetalsProps = {
  count?: number
  className?: string
  burst?: boolean
}

export function Petals({ count = 16, className = '', burst = false }: PetalsProps) {
  const reduced = usePrefersReducedMotion()
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 100}%`,
        delay: `${(i * 0.47) % 8}s`,
        duration: `${14 + (i % 7)}s`,
        size: 10 + (i % 5) * 3,
        drift: 20 + (i % 6) * 8,
        rotate: i % 2 === 0 ? 360 : -360,
        opacity: 0.35 + (i % 5) * 0.1,
      })),
    [count],
  )

  if (reduced) return null

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {items.map((p) => (
        <span
          key={p.id}
          className={burst ? 'petal petal-burst' : 'petal'}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.4,
            animationDelay: burst ? `${p.id * 40}ms` : p.delay,
            animationDuration: burst ? '2.8s' : p.duration,
            ['--drift' as string]: `${p.drift}px`,
            ['--spin' as string]: `${p.rotate}deg`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  )
}
