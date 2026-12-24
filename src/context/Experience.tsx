import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { personal } from '../config/personal'
import { dict, fill, type Dictionary } from '../i18n'
import { AmbientScore, TrackPlayer } from '../lib/music'

type MusicEngine = AmbientScore | TrackPlayer

const music: MusicEngine = personal.musicSrc
  ? new TrackPlayer(personal.musicSrc)
  : new AmbientScore()

type ExperienceValue = {
  dict: Dictionary
  t: (template: string) => string
  opened: boolean
  openExperience: () => void
  musicOn: boolean
  volume: number
  toggleMusic: () => Promise<void>
  setVolume: (v: number) => void
}

const ExperienceContext = createContext<ExperienceValue | null>(null)

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [volume, setVolumeState] = useState(0.35)

  const t = useCallback((template: string) => fill(template), [])
  const openExperience = useCallback(() => setOpened(true), [])

  const setVolume = useCallback((v: number) => {
    setVolumeState(v)
    music.setVolume(v)
  }, [])

  const toggleMusic = useCallback(async () => {
    if (music.playing) {
      await music.stop()
      setMusicOn(false)
    } else {
      music.setVolume(volume)
      await music.start()
      setMusicOn(true)
    }
  }, [volume])

  const value = useMemo(
    () => ({
      dict,
      t,
      opened,
      openExperience,
      musicOn,
      volume,
      toggleMusic,
      setVolume,
    }),
    [t, opened, openExperience, musicOn, volume, toggleMusic, setVolume],
  )

  return (
    <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
  )
}

export function useExperience() {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useExperience must be used within ExperienceProvider')
  return ctx
}
