import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { ExperienceProvider, useExperience } from './context/Experience'
import { MusicControl } from './components/chrome/MusicControl'
import { CakeScene } from './components/scenes/CakeScene'
import { Cards } from './components/scenes/Cards'
import { Fireworks } from './components/scenes/Fireworks'
import { FlowerGift } from './components/scenes/FlowerGift'
import { Gallery } from './components/scenes/Gallery'
import { Hero } from './components/scenes/Hero'
import { LoveLetter } from './components/scenes/LoveLetter'
import { Opening } from './components/scenes/Opening'
import { HeartAndWish } from './components/extras/HeartAndWish'
import { SecretSurprise } from './components/extras/SecretSurprise'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

function Experience() {
  const { opened, openExperience, dict } = useExperience()
  const reduced = usePrefersReducedMotion()
  const [goldFlash, setGoldFlash] = useState(false)

  const handleOpen = useCallback(() => {
    setGoldFlash(true)
    const wait = reduced ? 200 : 900
    window.setTimeout(() => {
      openExperience()
      window.scrollTo({ top: 0 })
    }, wait)
  }, [openExperience, reduced])

  return (
    <>
      <a href="#flowers" className="skip-link">
        {dict.a11y.skip}
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start p-4 sm:p-5">
        <div className="pointer-events-auto">
          <MusicControl />
        </div>
      </header>

      <AnimatePresence>
        {goldFlash && !opened && (
          <motion.div
            className="gold-wash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!opened ? (
          <Opening key="open" onOpened={handleOpen} />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0.2 : 0.9 }}
          >
            <Hero />
            <FlowerGift />
            <CakeScene />
            <Cards />
            <Gallery />
            <HeartAndWish />
            <LoveLetter />
            <SecretSurprise />
            <Fireworks />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <ExperienceProvider>
      <Experience />
    </ExperienceProvider>
  )
}
