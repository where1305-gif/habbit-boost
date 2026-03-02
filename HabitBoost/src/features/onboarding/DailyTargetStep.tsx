import { ArrowLeft, Sparkles } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { cn } from '../../lib/cn'

interface DailyTargetStepProps {
  value: number
  onChange: (value: number) => void
  onComplete: () => void
  onBack: () => void
  isSubmitting: boolean
}

const targets = [1, 2, 3, 5, 7, 10]

const targetLabels: Record<number, { label: string; emoji: string }> = {
  1: { label: 'Easy start', emoji: '🌱' },
  2: { label: 'Light', emoji: '🌿' },
  3: { label: 'Balanced', emoji: '⚖️' },
  5: { label: 'Ambitious', emoji: '🔥' },
  7: { label: 'Intense', emoji: '💪' },
  10: { label: 'All in', emoji: '🚀' },
}

function DailyTargetStep({ value, onChange, onComplete, onBack, isSubmitting }: DailyTargetStepProps) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-800 p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Set your daily target</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">How many habits do you want to complete each day? Start small — you can adjust later.</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8">
        {targets.map((t) => {
          const info = targetLabels[t]
          return (
            <button
              key={t}
              onClick={() => onChange(t)}
              className={cn(
                'flex flex-col items-center gap-1.5 p-4 rounded-2xl border-2 transition-all',
                value === t
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-400 shadow-sm'
                  : 'border-gray-100 dark:border-slate-700 hover:border-gray-200 dark:hover:border-slate-600',
              )}
            >
              <span className="text-2xl">{info.emoji}</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">{t}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">{info.label}</span>
            </button>
          )
        })}
      </div>

      <Button onClick={onComplete} className="w-full" size="lg" isLoading={isSubmitting}>
        <Sparkles className="w-5 h-5" />
        Let's Go!
      </Button>
    </div>
  )
}

export { DailyTargetStep }
