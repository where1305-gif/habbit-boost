import { NavLink } from 'react-router-dom'
import { LayoutDashboard, BarChart3, Trophy, User, Flag } from 'lucide-react'
import { cn } from '../../lib/cn'

const tabs = [
  { to: '/app', icon: LayoutDashboard, label: 'Home', end: true },
  { to: '/app/challenges', icon: Flag, label: 'Challenges', end: false },
  { to: '/app/analytics', icon: BarChart3, label: 'Analytics', end: false },
  { to: '/app/achievements', icon: Trophy, label: 'Awards', end: false },
  { to: '/app/profile', icon: User, label: 'Profile', end: false },
]

function BottomTabBar() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-gray-200/80 dark:border-slate-800 safe-area-bottom safe-area-x">
      <div className="flex items-center justify-around px-1 py-1.5">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 rounded-xl text-[11px] font-medium transition-colors',
                'min-w-[56px] min-h-[44px] justify-center',
                isActive
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-gray-400 dark:text-gray-500 active:text-gray-600 dark:active:text-gray-300',
              )
            }
          >
            {({ isActive }) => (
              <>
                <tab.icon className={cn('w-5 h-5', isActive && 'fill-current')} />
                <span>{tab.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export { BottomTabBar }
