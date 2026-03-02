import { NavLink } from 'react-router-dom'
import { LayoutDashboard, BarChart3, Trophy, User, ChevronLeft, ChevronRight, Sparkles, Flag } from 'lucide-react'
import { cn } from '../../lib/cn'
import { useUIStore } from '../../stores/uiStore'

const navItems = [
  { to: '/app', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/app/challenges', icon: Flag, label: 'Challenges', end: false },
  { to: '/app/analytics', icon: BarChart3, label: 'Analytics', end: false },
  { to: '/app/achievements', icon: Trophy, label: 'Achievements', end: false },
  { to: '/app/profile', icon: User, label: 'Profile', end: false },
]

function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore()

  return (
    <aside
      className={cn(
        'hidden lg:flex flex-col h-screen sticky top-0 border-r border-gray-200 dark:border-slate-800',
        'bg-white dark:bg-slate-900 transition-all duration-300',
        sidebarCollapsed ? 'w-[68px]' : 'w-[240px]',
      )}
    >
      <div className={cn('flex items-center gap-3 p-4 border-b border-gray-100 dark:border-slate-800', sidebarCollapsed && 'justify-center')}>
        <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-600 rounded-xl flex items-center justify-center text-white shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        {!sidebarCollapsed && (
          <span className="font-bold text-lg text-gray-900 dark:text-white">HabitBoost</span>
        )}
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                sidebarCollapsed && 'justify-center px-2.5',
                isActive
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                  : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-slate-800',
              )
            }
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {!sidebarCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-100 dark:border-slate-800">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-slate-800 transition-colors"
        >
          {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <><ChevronLeft className="w-4 h-4" /><span>Collapse</span></>}
        </button>
      </div>
    </aside>
  )
}

export { Sidebar }
