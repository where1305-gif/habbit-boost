import * as Dialog from '@radix-ui/react-dialog'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../../lib/cn'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  description?: string
  children: React.ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
} as const

function Modal({ open, onClose, title, description, children, className, size = 'md' }: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(v) => { if (!v) onClose() }}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              />
            </Dialog.Overlay>

            {/* Desktop: centered dialog / Mobile: bottom sheet */}
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 pointer-events-none">
              <Dialog.Content asChild>
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 100 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className={cn(
                    'pointer-events-auto w-full',
                    'bg-white dark:bg-slate-900 shadow-2xl',
                    'border border-gray-100 dark:border-slate-800',
                    'focus:outline-none',
                    // Mobile: full-width bottom sheet with rounded top
                    'rounded-t-3xl sm:rounded-3xl',
                    'max-h-[92vh] sm:max-h-[85vh]',
                    'overflow-hidden',
                    'p-5 sm:p-6',
                    'safe-area-bottom',
                    sizeMap[size],
                    className,
                  )}
                >
                  {/* Drag handle for mobile */}
                  <div className="sm:hidden flex justify-center mb-3 -mt-1">
                    <div className="w-10 h-1 rounded-full bg-gray-300 dark:bg-slate-600" />
                  </div>

                  {title && (
                    <div className="flex items-center justify-between mb-4 sm:mb-5">
                      <div className="min-w-0 pr-2">
                        <Dialog.Title className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                          {title}
                        </Dialog.Title>
                        {description && (
                          <Dialog.Description className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {description}
                          </Dialog.Description>
                        )}
                      </div>
                      <Dialog.Close asChild>
                        <button className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-slate-800 active:bg-gray-200 dark:active:bg-slate-700 transition-colors shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center">
                          <X className="w-5 h-5" />
                        </button>
                      </Dialog.Close>
                    </div>
                  )}

                  <div className="overflow-y-auto max-h-[calc(92vh-6rem)] sm:max-h-[calc(85vh-6rem)] overscroll-contain">
                    {children}
                  </div>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}

export { Modal, type ModalProps }
