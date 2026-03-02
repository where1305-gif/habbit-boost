import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { MOOD_OPTIONS } from '../../lib/constants'
import type { MoodScore } from '../../types'

interface MoodSelectorProps {
  value: MoodScore | null
  onChange: (mood: MoodScore) => void
  size?: 'sm' | 'md'
}

function MoodSelector({ value, onChange, size = 'md' }: MoodSelectorProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {MOOD_OPTIONS.map((opt) => (
        <motion.button
          key={opt.value}
          type="button"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChange(opt.value as MoodScore)}
          className={cn(
            'flex flex-col items-center gap-1 rounded-xl transition-all',
            size === 'sm' ? 'p-2' : 'p-3',
            value === opt.value
              ? 'bg-gray-100 dark:bg-slate-800 ring-2 ring-brand-500 scale-110'
              : 'hover:bg-gray-50 dark:hover:bg-slate-800/50',
          )}
        >
          <span className={size === 'sm' ? 'text-xl' : 'text-2xl'}>{opt.emoji}</span>
          <span className={cn(
            'font-medium',
            size === 'sm' ? 'text-[9px]' : 'text-[10px]',
            value === opt.value ? 'text-gray-700 dark:text-gray-200' : 'text-gray-400 dark:text-gray-500',
          )}>
            {opt.label}
          </span>
        </motion.button>
      ))}
    </div>
  )
}

export { MoodSelector }
