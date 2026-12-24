import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { personal } from '../../config/personal'
import { useExperience } from '../../context/Experience'

export function SecretSurprise() {
  const { dict } = useExperience()
  const [open, setOpen] = useState(false)
  const message = personal.secretSurprise

  return (
    <div className="py-8 text-center">
      <button type="button" className="btn-ghost" onClick={() => setOpen(true)}>
        {dict.extras.secretCta}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-night/80 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="relative max-w-md rounded-[32px] bg-gradient-to-br from-cream to-blush p-8 text-center shadow-2xl"
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-3xl">💌</p>
              <p className="font-display mt-4 whitespace-pre-line text-xl leading-relaxed text-burgundy">
                {message}
              </p>
              <button type="button" className="btn-gold mt-8" onClick={() => setOpen(false)}>
                {dict.extras.secretClose}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
