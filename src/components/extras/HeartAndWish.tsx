import { useExperience } from '../../context/Experience'
import { Section } from '../ui/Section'
import { InteractiveHeart } from './InteractiveHeart'
import { WishJournal } from './WishJournal'

export function HeartAndWish() {
  const { dict } = useExperience()
  return (
    <Section className="bg-gradient-to-b from-transparent via-blush/20 to-transparent">
      <div className="grid items-start gap-14 lg:grid-cols-2">
        <InteractiveHeart />
        <WishJournal />
      </div>
      <p className="sr-only">{dict.extras.heartHint}</p>
    </Section>
  )
}
