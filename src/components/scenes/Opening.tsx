import { motion } from 'framer-motion'
import { useState } from 'react'
import { personal } from '../../config/personal'
import { useExperience } from '../../context/Experience'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Petals } from '../atmosphere/Petals'
import { Sparkles } from '../atmosphere/Sparkles'

export function Opening({ onOpened }: { onOpened: () => void }) {
  const { dict, t } = useExperience()
  const reduced = usePrefersReducedMotion()
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    onOpened()
  }

  return (
    <motion.div
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-night px-5"
      initial={{ opacity: 1 }}
      exit={
        reduced
          ? { opacity: 0 }
          : { opacity: 0, filter: 'brightness(1.8)', transition: { duration: 1.1 } }
      }
    >
      <Sparkles count={48} gold />
      <Petals count={12} />
      <div className="vignette" />

      <motion.p
        className="mb-10 max-w-md text-center text-sm tracking-[0.18em] text-cream/70 sm:text-base"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1.1 }}
      >
        {t(dict.open.whisper)}
      </motion.p>

      <motion.img
        src={personal.photos.mercySmile}
        alt={personal.receiverName}
        className="open-portrait mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.9 }}
      />

      <Envelope opening={opening} />

      <motion.h1
        className="font-display mt-10 max-w-lg text-center text-3xl font-medium text-cream sm:text-5xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 1 }}
      >
        {t(dict.open.greeting)}
      </motion.h1>

      <motion.button
        type="button"
        className="btn-gold mt-10"
        onClick={open}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        whileTap={{ scale: 0.98 }}
      >
        {dict.open.cta}
      </motion.button>

      <p className="mt-6 font-script text-2xl text-cream/70">{personal.receiverFullName}</p>
      <p className="mt-3 text-xs tracking-widest text-cream/30">{personal.senderName}</p>
    </motion.div>
  )
}

function Envelope({ opening }: { opening: boolean }) {
  return (
    <div className={`envelope-wrap relative h-40 w-56 sm:h-48 sm:w-72 ${opening ? 'is-open' : ''}`}>
      <div className="envelope-body">
        <div className="envelope-pocket" />
        <div className="envelope-flap" />
        <div className="envelope-seal">
          <span className="seal-heart">❤</span>
        </div>
      </div>
    </div>
  )
}
