import { useMemo } from 'react'
import { Quote, ArrowBigUp } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { MOTIVATIONAL_MESSAGES, COMEBACK_MESSAGES } from '../../lib/constants'
import { useGamificationStore } from '../../stores/gamificationStore'
import { getDaysSinceDate } from '../../lib/dateUtils'

function MotivationCard() {
  const stats = useGamificationStore((s) => s.stats)
  const lastActive = stats.lastActiveDate

  const isComeback = useMemo(() => {
    if (!lastActive) return false
    return getDaysSinceDate(lastActive) >= 3
  }, [lastActive])

  const message = useMemo(() => {
    if (isComeback) {
      const idx = Math.floor(Math.random() * COMEBACK_MESSAGES.length)
      return { text: COMEBACK_MESSAGES[idx], author: 'HabitBoost', isComeback: true }
    }
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000)
    const msg = MOTIVATIONAL_MESSAGES[dayOfYear % MOTIVATIONAL_MESSAGES.length]
    return { text: msg.text, author: msg.author, isComeback: false }
  }, [isComeback])

  if (message.isComeback) {
    return (
      <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/10 border-amber-100 dark:border-amber-800/30">
        <div className="flex gap-3">
          <ArrowBigUp className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-800 dark:text-amber-200 leading-relaxed mb-1">
              {message.text}
            </p>
            <p className="text-xs text-amber-600/70 dark:text-amber-400/60">— {message.author}</p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="bg-gradient-to-br from-brand-50 to-brand-100/50 dark:from-brand-900/20 dark:to-brand-900/10 border-brand-100 dark:border-brand-800/30">
      <div className="flex gap-3">
        <Quote className="w-5 h-5 text-brand-400 dark:text-brand-500 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-brand-800 dark:text-brand-200 leading-relaxed mb-1.5">
            "{message.text}"
          </p>
          <p className="text-xs text-brand-600/70 dark:text-brand-400/60">— {message.author}</p>
        </div>
      </div>
    </Card>
  )
}

export { MotivationCard }
