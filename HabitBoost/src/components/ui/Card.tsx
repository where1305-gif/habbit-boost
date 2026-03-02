import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'interactive' | 'glass'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
  none: '',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-6',
} as const

const variantMap = {
  default: 'bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm',
  elevated: 'bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-md hover:shadow-lg transition-shadow',
  interactive: 'bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:border-brand-200 dark:hover:border-brand-800 cursor-pointer transition-all',
  glass: 'bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/30',
} as const

function Card({ className, variant = 'default', padding = 'md', children, ...props }: CardProps) {
  return (
    <div className={cn(variantMap[variant], paddingMap[padding], className)} {...props}>
      {children}
    </div>
  )
}

export { Card, type CardProps }
