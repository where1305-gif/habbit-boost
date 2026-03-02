import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import { cn } from '../../lib/cn'
import { formatDuration } from '../../lib/constants'

interface TimerButtonProps {
  elapsed: number
  target: number
  onSave: (duration: number) => void
  isCompleted: boolean
}

function TimerButton({ elapsed, target, onSave, isCompleted }: TimerButtonProps) {
  const [running, setRunning] = useState(false)
  const [sessionSeconds, setSessionSeconds] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval>>()
  const onSaveRef = useRef(onSave)
  onSaveRef.current = onSave

  const totalElapsed = elapsed + sessionSeconds
  const progress = Math.min(totalElapsed / target, 1)
  const done = totalElapsed >= target

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setSessionSeconds((s) => {
        const next = s + 1
        if (elapsed + next >= target) {
          clearInterval(intervalRef.current)
          setRunning(false)
          return next
        }
        return next
      })
    }, 1000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running, elapsed, target])

  const handleToggle = useCallback(() => {
    if (done || isCompleted) return
    if (running) {
      clearInterval(intervalRef.current)
      setRunning(false)
      setSessionSeconds((prev) => {
        if (prev > 0) onSaveRef.current(prev)
        return 0
      })
    } else {
      setRunning(true)
    }
  }, [running, done, isCompleted])

  // Auto-save when timer reaches target (setRunning(false) from interval)
  const prevRunning = useRef(running)
  useEffect(() => {
    if (prevRunning.current && !running && sessionSeconds > 0) {
      onSaveRef.current(sessionSeconds)
      setSessionSeconds(0)
    }
    prevRunning.current = running
  }, [running, sessionSeconds])

  const circumference = 2 * Math.PI * 18

  return (
    <div className="flex items-center gap-3">
      <div className="relative w-12 h-12">
        <svg className="w-12 h-12 -rotate-90" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="3"
            className="text-gray-200 dark:text-slate-700" />
          <motion.circle
            cx="20" cy="20" r="18" fill="none" strokeWidth="3" strokeLinecap="round"
            className="text-brand-500"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset: circumference * (1 - progress) }}
            transition={{ duration: 0.3 }}
          />
        </svg>
        <button
          onClick={handleToggle}
          disabled={done || isCompleted}
          className="absolute inset-0 flex items-center justify-center"
        >
          {done || isCompleted ? (
            <span className="text-brand-600 dark:text-brand-400 text-xs font-bold">Done</span>
          ) : running ? (
            <Pause className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          ) : (
            <Play className="w-4 h-4 text-brand-600 dark:text-brand-400 ml-0.5" />
          )}
        </button>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-1">
          <span className={cn(
            'text-sm font-bold tabular-nums',
            done ? 'text-brand-600 dark:text-brand-400' : 'text-gray-800 dark:text-gray-100',
          )}>
            {formatDuration(totalElapsed)}
          </span>
          <span className="text-xs text-gray-400">/ {formatDuration(target)}</span>
        </div>
        {running && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] text-brand-500 font-medium"
          >
            Running...
          </motion.p>
        )}
      </div>
    </div>
  )
}

export { TimerButton }
