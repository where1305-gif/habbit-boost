import { cn } from '../../lib/cn'
import { HABIT_ICONS } from '../../lib/constants'

interface IconPickerProps {
  value: string
  onChange: (icon: string) => void
}

function IconPicker({ value, onChange }: IconPickerProps) {
  return (
    <div className="grid grid-cols-9 gap-1.5">
      {HABIT_ICONS.map((icon) => (
        <button
          key={icon}
          type="button"
          onClick={() => onChange(icon)}
          className={cn(
            'w-9 h-9 flex items-center justify-center rounded-xl text-lg transition-all',
            value === icon
              ? 'bg-brand-100 dark:bg-brand-900/30 ring-2 ring-brand-500 scale-110'
              : 'hover:bg-gray-100 dark:hover:bg-slate-800',
          )}
        >
          {icon}
        </button>
      ))}
    </div>
  )
}

export { IconPicker }
