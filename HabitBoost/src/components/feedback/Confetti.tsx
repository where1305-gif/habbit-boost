import { useEffect } from 'react'
import confetti from 'canvas-confetti'

interface ConfettiProps {
  fire: boolean
  onComplete?: () => void
}

function Confetti({ fire, onComplete }: ConfettiProps) {
  useEffect(() => {
    if (!fire) return

    const duration = 2000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#0D9488', '#2DD4BF', '#F59E0B', '#8B5CF6', '#F43F5E'],
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#0D9488', '#2DD4BF', '#F59E0B', '#8B5CF6', '#F43F5E'],
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      } else {
        onComplete?.()
      }
    }

    frame()
  }, [fire, onComplete])

  return null
}

export { Confetti }
