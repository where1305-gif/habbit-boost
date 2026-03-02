import { motion } from 'framer-motion'
import { Check, ArrowLeft } from 'lucide-react'
import { SUGGESTED_HABITS } from '../../lib/constants'
import { Button } from '../../components/ui/Button'
import { cn } from '../../lib/cn'

interface HabitSuggestionsStepProps {
  focusAreas: string[]
  selected: { title: string; category: string }[]
  onSelect: (habits: { title: string; category: string }[]) => void
  onNext: () => void
  onBack: () => void
}

function HabitSuggestionsStep({ focusAreas, selected, onSelect, onNext, onBack }: HabitSuggestionsStepProps) {
  const suggestions = focusAreas.flatMap(
    (area) => SUGGESTED_HABITS[area]?.map((h) => ({ ...h, areaId: area })) || [],
  )

  function toggleHabit(title: string, category: string) {
    const exists = selected.some((h) => h.title === title)
    if (exists) {
      onSelect(selected.filter((h) => h.title !== title))
    } else {
      onSelect([...selected, { title, category }])
    }
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-800 p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Pick some starter habits</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Based on your focus areas. You can always add more later.</p>
      </div>

      <div className="space-y-2 max-h-[360px] overflow-y-auto scrollbar-hide mb-6">
        {suggestions.map((habit, i) => {
          const isSelected = selected.some((h) => h.title === habit.title)
          return (
            <motion.button
              key={habit.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => toggleHabit(habit.title, habit.category)}
              className={cn(
                'w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all',
                isSelected
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-400'
                  : 'border-gray-100 dark:border-slate-700 hover:border-gray-200 dark:hover:border-slate-600',
              )}
            >
              <span className="text-xl">{habit.icon}</span>
              <span className="flex-1 font-medium text-sm text-gray-800 dark:text-gray-200">{habit.title}</span>
              <div
                className={cn(
                  'w-6 h-6 rounded-lg flex items-center justify-center transition-colors',
                  isSelected
                    ? 'bg-brand-600 text-white'
                    : 'border-2 border-gray-200 dark:border-slate-600',
                )}
              >
                {isSelected && <Check className="w-3.5 h-3.5" />}
              </div>
            </motion.button>
          )
        })}
      </div>

      <Button onClick={onNext} className="w-full" size="lg" disabled={selected.length === 0}>
        Continue with {selected.length} habit{selected.length !== 1 ? 's' : ''}
      </Button>
    </div>
  )
}

export { HabitSuggestionsStep }
