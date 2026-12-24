import { useMemo } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function Sparkles({ count = 40, gold = false }: { count?: number; gold?: boolean }) {
  const reduced = usePrefersReducedMotion()
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 3) % 100}%`,
        top: `${(i * 29 + 7) % 100}%`,
        delay: `${(i * 0.31) % 6}s`,
        size: 1.5 + (i % 4),
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d) => (
        <span
          key={d.id}
          className={`sparkle ${gold ? 'sparkle-gold' : ''} ${reduced ? 'opacity-40' : ''}`}
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            animationDelay: d.delay,
            animationPlayState: reduced ? 'paused' : 'running',
          }}
        />
      ))}
    </div>
  )
}
