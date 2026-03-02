import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { BottomTabBar } from './BottomTabBar'

const pageTitles: Record<string, string> = {
  '/app': 'Dashboard',
  '/app/challenges': 'Challenges',
  '/app/analytics': 'Analytics',
  '/app/achievements': 'Achievements',
  '/app/profile': 'Profile',
  '/app/settings': 'Settings',
}

function AppShell() {
  const location = useLocation()
  const title = pageTitles[location.pathname] || ''

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar title={title} />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
      <BottomTabBar />
    </div>
  )
}

export { AppShell }
