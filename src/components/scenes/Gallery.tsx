import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'
import { personal, type Memory } from '../../config/personal'
import { useExperience } from '../../context/Experience'
import { Kicker, Section, Title } from '../ui/Section'

export function Gallery() {
  const { dict } = useExperience()
  const [open, setOpen] = useState<Memory | null>(null)

  return (
    <Section id="gallery" className="bg-cream/50">
      <Kicker>{dict.gallery.kicker}</Kicker>
      <Title>{dict.gallery.title}</Title>

      <ol className="relative mx-auto mt-16 max-w-2xl">
        <div className="absolute top-0 bottom-0 left-4 w-px bg-gold/40 sm:left-1/2" aria-hidden />
        {personal.memories.map((m, i) => {
          const left = i % 2 === 0
          return (
            <li
              key={m.id}
              className={`relative mb-12 pl-12 sm:w-1/2 sm:pl-0 ${left ? 'sm:pr-10 sm:text-right' : 'sm:ml-auto sm:pl-10'}`}
            >
              <span className="absolute top-6 left-[0.7rem] h-3 w-3 rounded-full border-2 border-gold bg-cream sm:left-1/2 sm:-translate-x-1/2" />
              <button
                type="button"
                className="memory-card w-full text-left"
                onClick={() => setOpen(m)}
                aria-label={dict.a11y.openPhoto}
              >
                {m.image ? (
                  <img src={m.image} alt="" className="memory-img" />
                ) : (
                  <div className="memory-placeholder">
                    <span>♡</span>
                    <p>{dict.gallery.placeholder}</p>
                  </div>
                )}
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.22em] text-gold-muted">
                  {m.date}
                </p>
                <p className="mt-1 font-display text-lg leading-snug text-burgundy">
                  {m.caption}
                </p>
              </button>
            </li>
          )
        })}
      </ol>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-night/80 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <FloatingMiniHearts />
            <motion.figure
              className="relative max-h-[86svh] w-full max-w-lg overflow-hidden rounded-3xl bg-cream p-4 shadow-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {open.image ? (
                <img src={open.image} alt="" className="max-h-[60svh] w-full rounded-2xl object-cover" />
              ) : (
                <div className="memory-placeholder h-56">
                  <span>♡</span>
                  <p>{dict.gallery.placeholder}</p>
                </div>
              )}
              <figcaption className="px-2 pt-4">
                <p className="text-[0.7rem] uppercase tracking-[0.22em] text-gold-muted">
                  {open.date}
                </p>
                <p className="mt-2 font-display text-xl text-burgundy">{open.caption}</p>
              </figcaption>
              <button
                type="button"
                className="absolute top-3 right-3 rounded-full bg-night/50 p-2 text-cream"
                onClick={() => setOpen(null)}
                aria-label={dict.gallery.close}
              >
                <X size={18} />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}

function FloatingMiniHearts() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 10 }, (_, i) => (
        <span
          key={i}
          className="lightbox-heart"
          style={{
            left: `${10 + i * 8}%`,
            animationDelay: `${i * 0.15}s`,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  )
}
