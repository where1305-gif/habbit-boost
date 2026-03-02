import { cn } from '../../lib/cn'
import { HABIT_COLORS } from '../../lib/constants'

interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
}

function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {HABIT_COLORS.map((color) => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          className={cn(
            'w-8 h-8 rounded-full transition-all',
            value === color
              ? 'ring-2 ring-offset-2 ring-gray-400 dark:ring-offset-slate-900 scale-110'
              : 'hover:scale-110',
          )}
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  )
}

export { ColorPicker }
