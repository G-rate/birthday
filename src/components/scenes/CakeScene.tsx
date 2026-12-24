import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { personal } from '../../config/personal'
import { useExperience } from '../../context/Experience'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Kicker, Section } from '../ui/Section'

type Phase = 'lit' | 'blowing' | 'out' | 'readyCut' | 'cut'

export function CakeScene() {
  const { dict } = useExperience()
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState<Phase>('lit')
  const wish = personal.birthdayMessage

  const blow = () => {
    if (phase !== 'lit') return
    if (reduced) {
      setPhase('out')
      window.setTimeout(() => setPhase('readyCut'), 800)
      return
    }
    setPhase('blowing')
    window.setTimeout(() => setPhase('out'), 1600)
    window.setTimeout(() => setPhase('readyCut'), 2800)
  }

  const cut = () => {
    if (phase !== 'readyCut') return
    setPhase('cut')
  }

  return (
    <Section id="cake" className="bg-gradient-to-b from-transparent to-burgundy/[0.04]">
      <Kicker>{dict.cake.kicker}</Kicker>
      <h2 className="font-display text-center text-3xl text-burgundy sm:text-4xl">
        {phase === 'lit' || phase === 'blowing' ? dict.cake.makeWish : dict.cake.cutTogether}
      </h2>

      <div className={`relative mx-auto mt-12 flex min-h-[420px] max-w-md flex-col items-center ${phase === 'out' ? 'cake-dim' : ''}`}>
        {phase === 'blowing' && <div className="wind-gust" aria-hidden />}
        <CakeVisual
          lit={phase === 'lit' || phase === 'blowing'}
          flickering={phase === 'blowing'}
          cut={phase === 'cut'}
        />

        <AnimatePresence mode="wait">
          {phase === 'out' && (
            <motion.p
              key="wish"
              className="mt-8 max-w-md whitespace-pre-line text-center font-display text-xl italic text-burgundy/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {wish}
            </motion.p>
          )}
        </AnimatePresence>

        {phase === 'cut' && (
          <motion.p
            className="mt-8 text-center font-display text-xl text-burgundy"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {dict.cake.sliceMessage}
          </motion.p>
        )}

        {phase === 'lit' && (
          <button type="button" className="btn-gold mt-8" onClick={blow}>
            {dict.cake.blow}
          </button>
        )}
        {phase === 'readyCut' && (
          <button type="button" className="btn-gold mt-8" onClick={cut}>
            {dict.cake.cut}
          </button>
        )}
      </div>
    </Section>
  )
}

function CakeVisual({
  lit,
  flickering,
  cut,
}: {
  lit: boolean
  flickering: boolean
  cut: boolean
}) {
  const candles = [0, 1, 2, 3, 4]

  return (
    <div className="relative h-[340px] w-[280px] sm:w-[320px]">
      <div className="absolute bottom-0 left-1/2 h-6 w-56 -translate-x-1/2 rounded-full bg-burgundy/15 blur-md" />

      <div className={`cake-stage ${cut ? 'is-cut' : ''}`}>
        <div className="cake-half cake-left">
          <Layers />
        </div>
        <div className="cake-half cake-right">
          <Layers />
        </div>
      </div>

      {!cut && (
        <div className="absolute top-6 left-1/2 flex -translate-x-1/2 gap-4">
          {candles.map((i) => (
            <Candle key={i} lit={lit} flicker={flickering} delay={i * 0.12} />
          ))}
        </div>
      )}

      {cut && (
        <motion.div
          className="knife"
          initial={{ x: 40, y: -80, rotate: -25, opacity: 0 }}
          animate={{ x: 8, y: 40, rotate: 12, opacity: 1 }}
          transition={{ duration: 0.7 }}
        />
      )}
    </div>
  )
}

function Layers() {
  return (
    <>
      <div className="layer layer-3">
        <Berries />
      </div>
      <div className="layer layer-2" />
      <div className="layer layer-1" />
    </>
  )
}

function Berries() {
  return (
    <div className="absolute -top-2 left-1/2 flex -translate-x-1/2 gap-3">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-3 w-3 rounded-full bg-[#9b1c2c] shadow-sm" />
      ))}
    </div>
  )
}

function Candle({ lit, flicker, delay }: { lit: boolean; flicker: boolean; delay: number }) {
  return (
    <div className="relative flex flex-col items-center">
      {lit && (
        <span
          className={`flame ${flicker ? 'flame-wind' : ''}`}
          style={{ animationDelay: `${delay}s` }}
        />
      )}
      <span className="h-10 w-[5px] rounded-sm bg-gradient-to-b from-cream to-gold" />
    </div>
  )
}
