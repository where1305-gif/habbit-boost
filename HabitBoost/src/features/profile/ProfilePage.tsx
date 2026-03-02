import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Settings, Calendar, CheckCircle2, Flame, Trophy, ChevronRight } from 'lucide-react'
import { PageContainer } from '../../components/layout/PageContainer'
import { Card } from '../../components/ui/Card'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { XPBar } from '../gamification/XPBar'
import { useAuthStore } from '../../stores/authStore'
import { useDerivedStats } from '../../hooks/useDerivedStats'
import { useHabitStore } from '../../stores/habitStore'

function ProfilePage() {
  const { user, signOutUser } = useAuthStore()
  const stats = useDerivedStats()
  const habits = useHabitStore((s) => s.habits)

  const memberSince = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Recently'

  return (
    <PageContainer maxWidth="sm">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        {/* Profile card */}
        <Card padding="lg" className="text-center">
          <Avatar
            name={user?.displayName || user?.email || ''}
            src={user?.photoURL}
            size="lg"
            className="mx-auto mb-4"
          />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-0.5">
            {user?.displayName || 'Habit Builder'}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{user?.email}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500">Member since {memberSince}</p>
        </Card>

        <XPBar />

        {/* Stats summary */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: CheckCircle2, label: 'Completions', value: stats.totalCompletions, color: 'text-brand-600 dark:text-brand-400' },
            { icon: Flame, label: 'Best Streak', value: `${stats.longestStreak}d`, color: 'text-amber-500' },
            { icon: Trophy, label: 'Badges Earned', value: stats.badges.length, color: 'text-violet-500' },
            { icon: Calendar, label: 'Active Habits', value: habits.length, color: 'text-blue-500' },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card padding="md" className="text-center">
                <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1.5`} />
                <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Settings link */}
        <Link to="/app/settings">
          <Card variant="interactive" padding="md" className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-gray-400" />
              <span className="font-medium text-gray-800 dark:text-gray-200">Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300 dark:text-gray-600" />
          </Card>
        </Link>

        <Button variant="outline" className="w-full" onClick={signOutUser}>
          Sign Out
        </Button>
      </motion.div>
    </PageContainer>
  )
}

export default ProfilePage
