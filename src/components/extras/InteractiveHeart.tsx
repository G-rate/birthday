import { useState, type MouseEvent } from 'react'
import { useExperience } from '../../context/Experience'

export function InteractiveHeart() {
  const { dict } = useExperience()
  const [beats, setBeats] = useState(0)
  const [bits, setBits] = useState<{ id: number; x: number; y: number }[]>([])

  const pulse = (e: MouseEvent<HTMLButtonElement>) => {
    setBeats((b) => b + 1)
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const id = Date.now()
    const x = rect.width / 2
    const y = rect.height / 2
    setBits((list) => [...list.slice(-12), { id, x, y }])
    window.setTimeout(() => setBits((list) => list.filter((p) => p.id !== id)), 900)
  }

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        className="heart-orb relative flex h-28 w-28 items-center justify-center"
        onClick={pulse}
        aria-label={dict.extras.heartHint}
      >
        <span className={`heart-core ${beats ? 'is-beating' : ''}`}>❤</span>
        {bits.map((p) => (
          <span key={p.id} className="heart-bit" style={{ left: p.x, top: p.y }}>
            ♥
          </span>
        ))}
      </button>
      <p className="mt-4 max-w-xs text-center text-sm text-burgundy/60">{dict.extras.heartHint}</p>
    </div>
  )
}
