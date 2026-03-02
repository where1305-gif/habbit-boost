import { motion, AnimatePresence } from 'framer-motion'
import { Confetti } from '../../components/feedback/Confetti'
import { Button } from '../../components/ui/Button'

interface LevelUpOverlayProps {
  open: boolean
  level: number
  onClose: () => void
}

function LevelUpOverlay({ open, level, onClose }: LevelUpOverlayProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <Confetti fire={open} />
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-2xl text-center max-w-sm mx-4 border border-gray-100 dark:border-slate-800"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-24 h-24 bg-gradient-to-br from-brand-500 to-brand-600 rounded-3xl flex items-center justify-center text-white text-4xl font-bold mx-auto mb-6 shadow-xl shadow-brand-500/30"
            >
              {level}
            </motion.div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Level Up!</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              You've reached <strong>Level {level}</strong>. Keep building amazing habits!
            </p>

            <Button onClick={onClose} className="w-full" size="lg">
              Continue
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export { LevelUpOverlay }
