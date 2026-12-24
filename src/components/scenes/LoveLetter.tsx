import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { personal } from '../../config/personal'
import { useExperience } from '../../context/Experience'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Kicker, Section, Title } from '../ui/Section'

export function LoveLetter() {
  const { dict, t } = useExperience()
  const reduced = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)
  const letter = personal.loveLetter

  return (
    <Section id="letter">
      <Kicker>{dict.letter.kicker}</Kicker>
      <Title>{dict.letter.title}</Title>

      <div className="mx-auto mt-12 max-w-2xl">
        {!open ? (
          <button type="button" className="letter-envelope mx-auto block" onClick={() => setOpen(true)}>
            <span className="letter-flap" />
            <span className="relative z-10 font-display text-xl text-burgundy">{dict.letter.open}</span>
          </button>
        ) : (
          <AnimatePresence>
            <motion.article
              className="letter-paper relative mx-auto overflow-hidden rounded-[28px] px-6 py-10 sm:px-12"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <img
                src={personal.photos.mercy}
                alt=""
                className="letter-portrait mb-6"
              />
              <TypeLines text={letter} reduced={reduced} />
              <p className="font-script mt-10 text-2xl text-burgundy">
                {dict.letter.withLove}
                <br />
                {t('{senderName}')} ❤️
              </p>
            </motion.article>
          </AnimatePresence>
        )}
      </div>
    </Section>
  )
}

function TypeLines({ text, reduced }: { text: string; reduced: boolean }) {
  const [shown, setShown] = useState(reduced ? text.length : 0)

  useEffect(() => {
    if (reduced) return
    setShown(0)
    let i = 0
    const id = window.setInterval(() => {
      i += 2
      setShown(i)
      if (i >= text.length) window.clearInterval(id)
    }, 18)
    return () => window.clearInterval(id)
  }, [text, reduced])

  return (
    <p className="font-letter whitespace-pre-wrap text-lg leading-8 text-burgundy/85">
      {text.slice(0, shown)}
      {shown < text.length && <span className="caret">▍</span>}
    </p>
  )
}
