import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { ConfirmDialog } from '../../components/feedback/ConfirmDialog'
import { HabitCard } from './HabitCard'
import { HabitForm } from './HabitForm'
import { HabitDetailSheet } from './HabitDetailSheet'
import { useHabitStore } from '../../stores/habitStore'
import { logError } from '../../lib/logger'
import type { Habit } from '../../types'

interface HabitListProps {
  habits: Habit[]
  userId: string
}

function HabitList({ habits, userId }: HabitListProps) {
  const deleteHabit = useHabitStore((s) => s.deleteHabit)
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null)
  const [detailHabit, setDetailHabit] = useState<Habit | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    if (!deletingId || isDeleting) return
    setIsDeleting(true)
    try {
      await deleteHabit(deletingId)
      toast.success('Habit deleted')
      setDeletingId(null)
    } catch (err) {
      logError(err, { action: 'delete_habit', feature: 'habits', extra: { habitId: deletingId } })
      toast.error('Failed to delete habit')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              userId={userId}
              onEdit={setEditingHabit}
              onDelete={setDeletingId}
              onDetail={setDetailHabit}
            />
          ))}
        </AnimatePresence>
      </div>

      <HabitForm
        open={!!editingHabit}
        onClose={() => setEditingHabit(null)}
        userId={userId}
        habit={editingHabit || undefined}
      />

      <HabitDetailSheet
        habit={detailHabit}
        open={!!detailHabit}
        onClose={() => setDetailHabit(null)}
        onEdit={(h) => { setDetailHabit(null); setTimeout(() => setEditingHabit(h), 200) }}
      />

      <ConfirmDialog
        open={!!deletingId}
        onClose={() => { if (!isDeleting) setDeletingId(null) }}
        onConfirm={handleDelete}
        title="Delete this habit?"
        description="This will permanently remove the habit and all its history. This action cannot be undone."
        icon={Trash2}
        confirmLabel="Delete"
        cancelLabel="Keep"
        variant="danger"
        isLoading={isDeleting}
      />
    </>
  )
}

export { HabitList }
