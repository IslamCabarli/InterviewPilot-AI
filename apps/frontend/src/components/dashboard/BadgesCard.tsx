import type { Badge } from '../../api/gamification'
import { useAppTranslations } from '../../i18n/useAppTranslations'
import BadgeCard from '../BadgeCard'
import { Card, Eyebrow } from '../ui'

export default function BadgesCard({ badges }: { badges: Badge[] }) {
  const { t } = useAppTranslations()
  const unlocked = badges.filter((badge) => badge.unlocked).length

  return (
    <Card>
      <div className="flex items-baseline justify-between">
        <Eyebrow>{t.dashboard.achievements}</Eyebrow>
        <span className="font-mono text-xs text-text-secondary">
          {unlocked}/{badges.length}
        </span>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {badges.map((badge) => (
          <li key={badge.key}>
            <BadgeCard badge={badge} />
          </li>
        ))}
      </ul>
    </Card>
  )
}