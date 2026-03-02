import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Pencil, Trash2, Info, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import { Card } from '../../components/ui/Card'
import { cn } from '../../lib/cn'
import { getHabitIcon, TAG_COLORS, XP_PER_COMPLETION, getDifficultyXPMultiplier, formatDuration } from '../../lib/constants'
import { useHabitStore } from '../../stores/habitStore'
import { QuantityInput } from './QuantityInput'
import { TimerButton } from './TimerButton'
import type { Habit } from '../../types'

interface HabitCardProps {
  habit: Habit
  userId: string
  onEdit: (habit: Habit) => void
  onDelete: (habitId: string) => void
  onDetail?: (habit: Habit) => void
}

function HabitCard({ habit, userId, onEdit, onDelete, onDetail }: HabitCardProps) {
  const toggleCompletion = useHabitStore((s) => s.toggleCompletion)
  const incrementQuantity = useHabitStore((s) => s.incrementQuantity)
  const saveTimerCompletion = useHabitStore((s) => s.saveTimerCompletion)
  const getHabitProgress = useHabitStore((s) => s.getHabitProgress)
  const { isCompleted, amount, duration } = getHabitProgress(habit.id)
  const [isAnimating, setIsAnimating] = useState(false)

  const habitType = habit.habitType || 'boolean'
  const hasCustomIcon = !!habit.icon && habit.icon !== ''
  const fallback = getHabitIcon(habit.title, habit.tags || [])

  const iconBg = hasCustomIcon
    ? `bg-[${habit.color}]/10`
    : fallback.bg
  const iconDarkBg = hasCustomIcon ? '' : fallback.darkBg

  async function handleBooleanToggle() {
    setIsAnimating(true)
    try {
      await toggleCompletion(userId, habit)
      if (!isCompleted) {
        const xp = Math.round(XP_PER_COMPLETION * getDifficultyXPMultiplier(habit.difficulty))
        toast.success(`+${xp} XP earned!`, { duration: 2000 })
      }
    } catch {
      toast.error('Failed to update habit')
    }
    setTimeout(() => setIsAnimating(false), 400)
  }

  async function handleNegativeToggle() {
    setIsAnimating(true)
    try {
      await toggleCompletion(userId, habit)
      if (!isCompleted) {
        toast.success('Stayed strong today!', { duration: 2000 })
      }
    } catch {
      toast.error('Failed to update')
    }
    setTimeout(() => setIsAnimating(false), 400)
  }

  function renderTrackingUI() {
    switch (habitType) {
      case 'quantity':
        return (
          <QuantityInput
            current={amount}
            target={habit.targetQuantity || 1}
            unit={habit.targetUnit || ''}
            onIncrement={() => incrementQuantity(userId, habit, 1)}
            onDecrement={() => incrementQuantity(userId, habit, -1)}
          />
        )
      case 'timer':
        return (
          <TimerButton
            elapsed={duration}
            target={habit.targetDuration || 600}
            onSave={(d) => saveTimerCompletion(userId, habit, d)}
            isCompleted={isCompleted}
          />
        )
      case 'negative':
        return (
          <motion.button
            onClick={handleNegativeToggle}
            animate={isAnimating ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.3 }}
            className={cn(
              'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300',
              isCompleted
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'bg-gray-50 dark:bg-slate-800 text-gray-300 dark:text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-900/20 dark:hover:text-emerald-400 border-2 border-gray-100 dark:border-slate-700 hover:border-emerald-200 dark:hover:border-emerald-700',
            )}
          >
            {isCompleted ? <ShieldCheck className="w-6 h-6" /> : <ShieldCheck className="w-5 h-5" />}
          </motion.button>
        )
      default:
        return (
          <motion.button
            onClick={handleBooleanToggle}
            animate={isAnimating ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.3 }}
            className={cn(
              'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300',
              isCompleted
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                : 'bg-gray-50 dark:bg-slate-800 text-gray-300 dark:text-gray-600 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-900/20 dark:hover:text-brand-400 border-2 border-gray-100 dark:border-slate-700 hover:border-brand-200 dark:hover:border-brand-700',
            )}
          >
            {isCompleted ? (
              <Check className="w-6 h-6" />
            ) : (
              <div className="w-2.5 h-2.5 rounded-full bg-current" />
            )}
          </motion.button>
        )
    }
  }

  const subtitleParts: string[] = []
  if (habitType === 'quantity') subtitleParts.push(`${habit.targetQuantity} ${habit.targetUnit}`)
  if (habitType === 'timer') subtitleParts.push(formatDuration(habit.targetDuration || 0))
  if (habitType === 'negative') subtitleParts.push('Avoid')
  if (habit.difficulty && habit.difficulty !== 'easy') subtitleParts.push(habit.difficulty)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, height: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      <Card
        className={cn(
          'group transition-all duration-300',
          isCompleted
            ? 'bg-brand-50/40 dark:bg-brand-900/10 border-brand-100 dark:border-brand-800/30'
            : 'hover:shadow-md hover:border-gray-200 dark:hover:border-slate-600',
        )}
        padding="none"
      >
        <div className="p-4">
          <div className="flex items-center gap-4">
            {/* Icon */}
            <button
              onClick={() => onDetail?.(habit)}
              className={cn(
                'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors',
                hasCustomIcon ? '' : iconBg,
                iconDarkBg,
              )}
              style={hasCustomIcon ? { backgroundColor: `${habit.color}15` } : undefined}
            >
              {hasCustomIcon ? (
                <span className="text-xl">{habit.icon}</span>
              ) : (
                <fallback.icon className="w-6 h-6" style={{ color: fallback.color }} />
              )}
            </button>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <p className={cn(
                  'font-semibold truncate',
                  isCompleted ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-gray-800 dark:text-gray-100',
                )}>
                  {habit.title}
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {subtitleParts.length > 0 && (
                  <span className="text-[10px] text-gray-400 dark:text-gray-500">
                    {subtitleParts.join(' · ')}
                  </span>
                )}
                {habit.tags && habit.tags.length > 0 && (
                  <>
                    {habit.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className={cn(
                          'text-[10px] px-2 py-0.5 rounded-full border font-medium',
                          TAG_COLORS[tag] || 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-slate-800 dark:text-gray-400 dark:border-slate-700',
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </>
                )}
              </div>
            </div>

            {/* Tracking UI */}
            {habitType === 'boolean' || habitType === 'negative' ? (
              renderTrackingUI()
            ) : null}
          </div>

          {/* Expanded tracking for quantity / timer */}
          {(habitType === 'quantity' || habitType === 'timer') && (
            <div className="mt-3 pl-16">
              {renderTrackingUI()}
            </div>
          )}
        </div>

        {/* Quick actions — always visible on mobile, hover-reveal on desktop */}
        <div
          className={cn(
            'flex gap-2 px-4 pb-3 pt-0 transition-all duration-200',
            isCompleted
              ? 'opacity-40'
              : 'opacity-100 lg:opacity-0 lg:group-hover:opacity-100',
          )}
        >
          <button
            onClick={() => onEdit(habit)}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[36px] bg-gray-50 dark:bg-slate-800 text-gray-600 dark:text-gray-400 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-slate-700 active:bg-gray-200 dark:active:bg-slate-600 transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" /> Edit
          </button>
          {onDetail && (
            <button
              onClick={() => onDetail(habit)}
              className="flex items-center gap-1.5 px-3 py-2 min-h-[36px] bg-gray-50 dark:bg-slate-800 text-gray-600 dark:text-gray-400 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-slate-700 active:bg-gray-200 dark:active:bg-slate-600 transition-colors"
            >
              <Info className="w-3.5 h-3.5" /> Details
            </button>
          )}
          <button
            onClick={() => onDelete(habit.id)}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[36px] bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-xs font-medium hover:bg-red-100 dark:hover:bg-red-900/30 active:bg-red-200 dark:active:bg-red-900/40 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      </Card>
    </motion.div>
  )
}

export { HabitCard }
