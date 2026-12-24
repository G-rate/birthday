import { motion } from 'framer-motion'
import { personal } from '../../config/personal'
import { useExperience } from '../../context/Experience'
import { birthdayState, countdownParts } from '../../lib/date'
import { useEffect, useState } from 'react'
import { Petals } from '../atmosphere/Petals'
import { Sparkles } from '../atmosphere/Sparkles'
import { Kicker } from '../ui/Section'

export function Hero() {
  const { dict, t } = useExperience()
  const state = birthdayState(personal.birthdayDate)

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-24 sm:pt-24">
      <div className="hero-glow" />
      <Sparkles count={28} gold />
      <Petals count={10} />
      <Moon />
      <FloatingHearts />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {state === 'today' && (
          <p className="mb-6 inline-block rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-xs tracking-[0.2em] text-gold-deep">
            {dict.hero.todayBanner}
          </p>
        )}
        {state === 'upcoming' && <Countdown />}

        <motion.div
          className="mx-auto mb-8"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <img
            src={personal.photos.mercy}
            alt={personal.receiverName}
            className="hero-portrait"
          />
        </motion.div>
        <Kicker>{t(dict.hero.aka)}</Kicker>
        <motion.h1

          className="font-display text-4xl font-medium leading-[1.15] text-burgundy sm:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {t(dict.hero.title)}
        </motion.h1>
        <motion.p
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-burgundy/70 sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          {dict.hero.subtitle}
        </motion.p>
        <motion.a
          href="#flowers"
          className="btn-gold mt-10 inline-flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {dict.hero.cta}
        </motion.a>
      </div>
    </section>
  )
}

function Countdown() {
  const { dict } = useExperience()
  const [parts, setParts] = useState(() => countdownParts(personal.birthdayDate))

  useEffect(() => {
    const id = window.setInterval(() => setParts(countdownParts(personal.birthdayDate)), 1000)
    return () => window.clearInterval(id)
  }, [])

  if (!parts) return null

  const cells = [
    parts.days,
    parts.hours,
    parts.minutes,
    parts.seconds,
  ]

  return (
    <div className="mb-8">
      <p className="mb-3 text-[0.7rem] uppercase tracking-[0.28em] text-gold-muted">{dict.hero.countdownLabel}</p>
      <div className="flex justify-center gap-3">
        {cells.map((n, i) => (
          <span
            key={i}
            className="glass-card flex h-14 w-14 items-center justify-center rounded-2xl font-display text-xl text-burgundy"
          >
            {String(n).padStart(2, '0')}
          </span>
        ))}
      </div>
    </div>
  )
}

function Moon() {
  return (
    <div className="pointer-events-none absolute top-16 right-8 h-24 w-24 rounded-full bg-gradient-to-br from-cream to-gold/50 opacity-80 shadow-[0_0_60px_rgba(232,213,163,0.55)] sm:top-20 sm:right-16 sm:h-32 sm:w-32" aria-hidden>
      <div className="absolute top-4 left-5 h-8 w-8 rounded-full bg-blush/20 blur-sm" />
    </div>
  )
}

function FloatingHearts() {
  const spots = [
    { l: '12%', t: '30%', d: '0s' },
    { l: '80%', t: '42%', d: '1.2s' },
    { l: '18%', t: '70%', d: '2s' },
    { l: '72%', t: '68%', d: '0.6s' },
  ]
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {spots.map((s, i) => (
        <span
          key={i}
          className="float-heart absolute text-burgundy/25"
          style={{ left: s.l, top: s.t, animationDelay: s.d }}
        >
          ♥
        </span>
      ))}
    </div>
  )
}
