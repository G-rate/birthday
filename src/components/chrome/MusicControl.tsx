import { Music2, Pause } from 'lucide-react'
import { useExperience } from '../../context/Experience'

export function MusicControl() {
  const { dict, musicOn, toggleMusic, volume, setVolume } = useExperience()

  return (
    <div className="glass-soft flex items-center gap-2 rounded-full py-1.5 pr-3 pl-2">
      <button
        type="button"
        onClick={() => void toggleMusic()}
        className="flex h-9 w-9 items-center justify-center rounded-full text-cream/90 transition hover:bg-white/10"
        aria-label={musicOn ? dict.music.pause : dict.music.play}
        title={musicOn ? dict.music.pause : dict.music.play}
      >
        {musicOn ? <Pause size={16} /> : <Music2 size={16} />}
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={(e) => setVolume(Number(e.target.value))}
        className="volume-slider w-20"
        aria-label={dict.music.label}
      />
    </div>
  )
}
