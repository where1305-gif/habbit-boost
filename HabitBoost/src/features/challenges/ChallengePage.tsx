import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus, Flag, Trophy } from 'lucide-react'
import { toast } from 'sonner'
import { PageContainer } from '../../components/layout/PageContainer'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/feedback/EmptyState'
import { ConfirmDialog } from '../../components/feedback/ConfirmDialog'
import { ChallengeCard } from './ChallengeCard'
import { NewChallengeModal, type OptimisticChallengePayload } from './NewChallengeModal'
import { useChallengeStore } from '../../stores/challengeStore'
import { useAuthStore } from '../../stores/authStore'
import { logError } from '../../lib/logger'
import type { Challenge } from '../../types'

function ChallengePage() {
  const user = useAuthStore((s) => s.user)
  const activeChallengesFromStore = useChallengeStore((s) => s.getActiveChallenges())
  const completedChallenges = useChallengeStore((s) => s.getCompletedChallenges())
  const abandonChallenge = useChallengeStore((s) => s.abandonChallenge)
  const [showNew, setShowNew] = useState(false)
  const [abandoningId, setAbandoningId] = useState<string | null>(null)
  const [isAbandoning, setIsAbandoning] = useState(false)
  const [pendingChallenge, setPendingChallenge] = useState<Challenge | null>(null)

  const activeChallenges = useMemo(() => {
    if (!pendingChallenge) return activeChallengesFromStore
    const match = activeChallengesFromStore.some(
      (c) => c.title === pendingChallenge.title && c.startDate === pendingChallenge.startDate,
    )
    if (match) return activeChallengesFromStore
    return [...activeChallengesFromStore, pendingChallenge]
  }, [activeChallengesFromStore, pendingChallenge])

  useEffect(() => {
    if (!pendingChallenge) return
    const matched = activeChallengesFromStore.some(
      (c) => c.title === pendingChallenge.title && c.startDate === pendingChallenge.startDate,
    )
    if (matched) setPendingChallenge(null)
  }, [activeChallengesFromStore, pendingChallenge])

  function handleOptimisticStart(payload: OptimisticChallengePayload) {
    setPendingChallenge({
      id: `pending-${Date.now()}`,
      userId: user?.uid ?? '',
      title: payload.title,
      description: payload.description,
      habitIds: payload.habitIds,
      duration: payload.duration,
      startDate: payload.startDate,
      endDate: payload.endDate,
      status: 'active',
      completedDays: 0,
      createdAt: new Date(),
    })
  }

  async function handleAbandon() {
    if (!abandoningId || isAbandoning) return
    setIsAbandoning(true)
    try {
      await abandonChallenge(abandoningId)
      toast.success('Challenge abandoned')
      setAbandoningId(null)
    } catch (err) {
      logError(err, { action: 'abandon_challenge', feature: 'challenges', extra: { challengeId: abandoningId } })
      toast.error('Failed to abandon challenge')
    } finally {
      setIsAbandoning(false)
    }
  }

  return (
    <PageContainer>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Active Challenges</h2>
          <Button size="sm" onClick={() => setShowNew(true)}>
            <Plus className="w-4 h-4" /> New Challenge
          </Button>
        </div>

        {activeChallenges.length === 0 ? (
          <EmptyState
            icon={Flag}
            title="No active challenges"
            description="Start a challenge to build momentum and push your consistency further."
            action={{ label: 'Start a Challenge', onClick: () => setShowNew(true) }}
          />
        ) : (
          <div className="space-y-3">
            {activeChallenges.map((c) => (
              <ChallengeCard
                key={c.id}
                challenge={c}
                onAbandon={c.id.startsWith('pending-') ? undefined : setAbandoningId}
                isPending={c.id.startsWith('pending-')}
              />
            ))}
          </div>
        )}

        {completedChallenges.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Completed</h3>
            </div>
            {completedChallenges.map((c) => (
              <ChallengeCard key={c.id} challenge={c} />
            ))}
          </div>
        )}
      </motion.div>

      <NewChallengeModal
        open={showNew}
        onClose={() => setShowNew(false)}
        onOptimisticStart={handleOptimisticStart}
        onOptimisticFailed={() => setPendingChallenge(null)}
      />

      <ConfirmDialog
        open={!!abandoningId}
        onClose={() => { if (!isAbandoning) setAbandoningId(null) }}
        onConfirm={handleAbandon}
        title="Abandon challenge?"
        description="Your progress will be saved but the challenge will be marked as abandoned."
        confirmLabel="Abandon"
        cancelLabel="Keep Going"
        variant="danger"
        isLoading={isAbandoning}
      />
    </PageContainer>
  )
}

export default ChallengePage
