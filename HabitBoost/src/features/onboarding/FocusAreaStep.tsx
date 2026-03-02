import { motion } from 'framer-motion'
import { FOCUS_AREAS } from '../../lib/constants'
import { Button } from '../../components/ui/Button'
import { cn } from '../../lib/cn'

interface FocusAreaStepProps {
  selected: string[]
  onSelect: (areas: string[]) => void
  onNext: () => void
}

function FocusAreaStep({ selected, onSelect, onNext }: FocusAreaStepProps) {
  function toggle(id: string) {
    onSelect(selected.includes(id) ? selected.filter((a) => a !== id) : [...selected, id])
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-800 p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">What do you want to focus on?</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Pick the areas that matter most to you. We'll suggest habits based on your choices.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        {FOCUS_AREAS.map((area, i) => (
          <motion.button
            key={area.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => toggle(area.id)}
            className={cn(
              'flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all',
              selected.includes(area.id)
                ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-400'
                : 'border-gray-100 dark:border-slate-700 hover:border-gray-200 dark:hover:border-slate-600',
            )}
          >
            <span className="text-2xl">{area.icon}</span>
            <span className="font-medium text-sm text-gray-900 dark:text-white">{area.label}</span>
          </motion.button>
        ))}
      </div>

      <Button onClick={onNext} className="w-full" size="lg" disabled={selected.length === 0}>
        Continue
      </Button>

      <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-3">
        Select at least one area
      </p>
    </div>
  )
}

export { FocusAreaStep }
