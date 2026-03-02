import { cn } from '../../lib/cn'

interface PageContainerProps {
  children: React.ReactNode
  className?: string
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl'
}

const maxWidthMap = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-5xl',
  xl: 'max-w-6xl',
} as const

function PageContainer({ children, className, maxWidth = 'lg' }: PageContainerProps) {
  return (
    <div className={cn('flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-28 lg:pb-6 safe-area-x', className)}>
      <div className={cn(maxWidthMap[maxWidth], 'mx-auto')}>
        {children}
      </div>
    </div>
  )
}

export { PageContainer }
