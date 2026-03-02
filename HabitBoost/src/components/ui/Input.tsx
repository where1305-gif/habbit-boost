import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ className, label, error, hint, id, ...props }, ref) {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border rounded-xl text-gray-900 dark:text-gray-100',
            'placeholder:text-gray-400 dark:placeholder:text-gray-500',
            'transition-all duration-200 outline-none',
            'focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500',
            error
              ? 'border-red-300 dark:border-red-700 focus:ring-red-500/40 focus:border-red-500'
              : 'border-gray-200 dark:border-slate-700',
            className,
          )}
          {...props}
        />
        {error && <p className="text-sm text-red-500 dark:text-red-400">{error}</p>}
        {hint && !error && <p className="text-sm text-gray-400 dark:text-gray-500">{hint}</p>}
      </div>
    )
  },
)

export { Input, type InputProps }
