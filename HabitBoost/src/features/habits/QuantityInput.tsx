import { motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { cn } from '../../lib/cn'

interface QuantityInputProps {
  current: number
  target: number
  unit: string
  onIncrement: () => void
  onDecrement: () => void
  disabled?: boolean
}

function QuantityInput({ current, target, unit, onIncrement, onDecrement, disabled }: QuantityInputProps) {
  const progress = Math.min(current / target, 1)
  const isComplete = current >= target

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onDecrement}
        disabled={disabled || current <= 0}
        className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700 disabled:opacity-30 transition-colors"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <div className="flex-1 min-w-[80px]">
        <div className="flex items-baseline justify-center gap-1 mb-1">
          <motion.span
            key={current}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            className={cn(
              'text-lg font-bold',
              isComplete ? 'text-brand-600 dark:text-brand-400' : 'text-gray-800 dark:text-gray-100',
            )}
          >
            {current}
          </motion.span>
          <span className="text-xs text-gray-400">/ {target} {unit}</span>
        </div>
        <div className="h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            className={cn(
              'h-full rounded-full',
              isComplete
                ? 'bg-brand-500'
                : 'bg-brand-400',
            )}
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          />
        </div>
      </div>

      <button
        onClick={onIncrement}
        disabled={disabled || isComplete}
        className={cn(
          'w-8 h-8 rounded-lg flex items-center justify-center transition-all',
          isComplete
            ? 'bg-brand-600 text-white'
            : 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/40',
          'disabled:opacity-30',
        )}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

export { QuantityInput }
