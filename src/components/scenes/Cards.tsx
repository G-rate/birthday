import { useState } from 'react'
import { Heart, Sparkle, Star, Flower2, Gift } from 'lucide-react'
import { personal } from '../../config/personal'
import { useExperience } from '../../context/Experience'
import { Kicker, Section, Title } from '../ui/Section'

const icons = {
  smile: Flower2,
  heart: Heart,
  star: Star,
  wish: Sparkle,
  secret: Gift,
}

export function Cards() {
  const { dict } = useExperience()

  return (
    <Section id="cards">
      <Kicker>{dict.cards.kicker}</Kicker>
      <Title>{dict.cards.title}</Title>
      <p className="mt-3 text-center text-sm text-burgundy/50">{dict.cards.hint}</p>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {personal.cards.map((card) => (
          <FlipCard
            key={card.id}
            title={card.title}
            message={card.message}
            icon={card.icon}
          />
        ))}
      </div>
    </Section>
  )
}

function FlipCard({
  title,
  message,
  icon,
}: {
  title: string
  message: string
  icon: keyof typeof icons
}) {
  const [flipped, setFlipped] = useState(false)
  const Icon = icons[icon]

  return (
    <button
      type="button"
      className={`flip-card ${flipped ? 'is-flipped' : ''} ${icon === 'secret' ? 'sm:col-span-2 lg:col-span-1' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      aria-label={title}
      aria-pressed={flipped}
    >
      <div className="flip-inner">
        <div className="flip-face flip-front">
          {icon === 'smile' ? (
            <img src={personal.photos.mercySmile} alt="" className="card-portrait mb-4" />
          ) : (
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
              <Icon size={22} />
            </span>
          )}
          <span className="font-display text-2xl text-burgundy">{title}</span>
        </div>
        <div className="flip-face flip-back" aria-hidden={!flipped}>
          <p className="text-sm leading-relaxed text-cream/90">{message}</p>
        </div>
      </div>
    </button>
  )
}
