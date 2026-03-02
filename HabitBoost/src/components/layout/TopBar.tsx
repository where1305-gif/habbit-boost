import { Sun, Moon, Flame, LogOut } from 'lucide-react'
import { useUIStore } from '../../stores/uiStore'
import { useAuthStore } from '../../stores/authStore'
import { useDerivedStats } from '../../hooks/useDerivedStats'
import { Avatar } from '../ui/Avatar'
import { Tooltip } from '../ui/Tooltip'
import { getXPProgressInLevel } from '../../lib/constants'

interface TopBarProps {
  title?: string
}

function TopBar({ title }: TopBarProps) {
  const { theme, toggleTheme } = useUIStore()
  const { user, signOutUser } = useAuthStore()
  const stats = useDerivedStats()
  const xp = getXPProgressInLevel(stats.xp)

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl border-b border-gray-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 safe-area-top">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-3">
          {title && (
            <h1 className="text-h2 font-semibold text-gray-900 dark:text-white">{title}</h1>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-3 mr-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {stats.level}
              </div>
              <div className="hidden md:block">
                <div className="h-1.5 w-20 rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500 rounded-full"
                    style={{ width: `${xp.percent}%` }}
                  />
                </div>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                  {xp.current}/{xp.needed} XP
                </p>
              </div>
            </div>
          </div>

          <Tooltip content={`${stats.currentStreak} day streak`}>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-100 dark:border-amber-500/20">
              <Flame className="w-4 h-4 fill-current" />
              <span className="font-semibold text-sm">{stats.currentStreak}</span>
            </div>
          </Tooltip>

          <Tooltip content={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl transition-all duration-300 text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </Tooltip>

          <Tooltip content="Sign out">
            <button
              onClick={signOutUser}
              className="p-2 rounded-xl transition-colors text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-slate-800"
              aria-label="Sign out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </Tooltip>

          <Avatar name={user?.displayName || user?.email || ''} src={user?.photoURL} size="sm" />
        </div>
      </div>
    </header>
  )
}

export { TopBar }
