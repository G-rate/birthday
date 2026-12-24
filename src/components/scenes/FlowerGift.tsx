import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useExperience } from '../../context/Experience'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Petals } from '../atmosphere/Petals'
import { Kicker, Section, Title } from '../ui/Section'

export function FlowerGift() {
  const { dict } = useExperience()
  const reduced = usePrefersReducedMotion()
  const [bloomed, setBloomed] = useState(false)
  const [shower, setShower] = useState(0)

  return (
    <Section id="flowers" className="bg-cream/40">
      <Kicker>{dict.flowers.kicker}</Kicker>
      <Title>{dict.flowers.title}</Title>

      <div className="relative mx-auto mt-14 flex min-h-[380px] max-w-lg flex-col items-center justify-end">
        {shower > 0 && <Petals key={shower} count={22} burst />}

        <button
          type="button"
          className="relative h-[300px] w-full max-w-sm cursor-pointer border-0 bg-transparent"
          onClick={() => bloomed && setShower((n) => n + 1)}
          aria-label={bloomed ? dict.flowers.tap : undefined}
        >
          {!bloomed ? (
            <Bud />
          ) : (
            <Bouquet reduced={reduced} />
          )}
        </button>

        <AnimatePresence>
          {bloomed && (
            <motion.p
              className="mt-8 max-w-md text-center font-display text-xl italic leading-relaxed text-burgundy/80"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {dict.flowers.quote}
            </motion.p>
          )}
        </AnimatePresence>

        {!bloomed ? (
          <button type="button" className="btn-gold mt-8" onClick={() => setBloomed(true)}>
            {dict.flowers.give}
          </button>
        ) : (
          <p className="mt-4 text-xs tracking-widest text-burgundy/40">{dict.flowers.tap}</p>
        )}
      </div>
    </Section>
  )
}

function Bud() {
  return (
    <div className="absolute inset-x-0 bottom-8 flex justify-center">
      <div className="relative">
        <div className="absolute -inset-8 rounded-full bg-gold/20 blur-2xl" />
        <svg viewBox="0 0 120 160" className="relative h-44 w-36">
          <path d="M58 160 C58 110 40 90 58 50" fill="none" stroke="#3d6b4f" strokeWidth="4" />
          <ellipse cx="60" cy="52" rx="22" ry="30" fill="#6b1d32" />
          <ellipse cx="60" cy="48" rx="14" ry="22" fill="#8b2e44" />
          <ellipse cx="60" cy="42" rx="7" ry="12" fill="#c9a227" opacity="0.7" />
        </svg>
      </div>
    </div>
  )
}

function Bouquet({ reduced }: { reduced: boolean }) {
  const roses = [
    { x: 110, y: 70, s: 1, rot: -18, delay: 0 },
    { x: 160, y: 50, s: 1.1, rot: 8, delay: 0.12 },
    { x: 70, y: 95, s: 0.9, rot: -32, delay: 0.2 },
    { x: 200, y: 90, s: 0.95, rot: 28, delay: 0.18 },
    { x: 135, y: 110, s: 0.85, rot: 4, delay: 0.28 },
  ]

  return (
    <motion.svg
      viewBox="0 0 280 280"
      className="mx-auto h-[300px] w-full"
      initial={reduced ? false : { scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <path d="M140 270 C140 190 90 160 140 120" fill="none" stroke="#3d6b4f" strokeWidth="5" />
      <path d="M140 250 C160 190 200 170 210 140" fill="none" stroke="#3d6b4f" strokeWidth="4" />
      <path d="M140 250 C120 200 70 180 80 140" fill="none" stroke="#3d6b4f" strokeWidth="4" />
      <path
        d="M90 200 Q140 230 190 200 Q140 250 90 200"
        fill="#c9a227"
        opacity="0.9"
      />
      <path d="M100 208 Q140 228 180 208" fill="none" stroke="#8b2e44" strokeWidth="3" />
      {roses.map((r, i) => (
        <g key={i} transform={`translate(${r.x}, ${r.y}) rotate(${r.rot})`}>
          <motion.g
            initial={reduced ? false : { scale: 0.2, opacity: 0 }}
            animate={{ scale: r.s, opacity: 1 }}
            transition={{ delay: r.delay, type: 'spring', stiffness: 120, damping: 14 }}
          >
            <Rose />
          </motion.g>
        </g>
      ))}
    </motion.svg>
  )
}

function Rose() {
  return (
    <g>
      <ellipse cx="0" cy="8" rx="18" ry="10" fill="#5a1a28" />
      <ellipse cx="-10" cy="0" rx="16" ry="20" fill="#6b1d32" transform="rotate(-20)" />
      <ellipse cx="10" cy="0" rx="16" ry="20" fill="#8b2e44" transform="rotate(20)" />
      <ellipse cx="0" cy="-6" rx="14" ry="18" fill="#a33b52" />
      <ellipse cx="0" cy="-2" rx="8" ry="12" fill="#c45c6a" />
      <ellipse cx="0" cy="2" rx="4" ry="6" fill="#e8d5a3" opacity="0.85" />
    </g>
  )
}
