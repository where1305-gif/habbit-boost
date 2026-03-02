import { Navigate, useLocation } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { useAuthStore } from '../../stores/authStore'

interface AuthGuardProps {
  children: React.ReactNode
}

function AuthGuard({ children }: AuthGuardProps) {
  const { user, profile, isLoading, isInitialized } = useAuthStore()
  const location = useLocation()

  if (!isInitialized || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950 safe-area-top safe-area-bottom">
        <div className="flex flex-col items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-600 rounded-3xl flex items-center justify-center shadow-lg shadow-brand-500/20 animate-pulse">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div className="text-center">
            <h1 className="text-lg font-bold text-gray-900 dark:text-white mb-1">HabitBoost</h1>
            <p className="text-sm text-gray-400 dark:text-gray-500">Loading your habits...</p>
          </div>
          <div className="w-24 h-1 bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-brand-500 rounded-full animate-[loading_1.5s_ease-in-out_infinite]" style={{ width: '60%' }} />
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  const isOnboardingRoute = location.pathname === '/onboarding'
  const needsOnboarding = profile && !profile.onboardingComplete

  if (needsOnboarding && !isOnboardingRoute) {
    return <Navigate to="/onboarding" replace />
  }

  if (!needsOnboarding && isOnboardingRoute) {
    return <Navigate to="/app" replace />
  }

  return <>{children}</>
}

export { AuthGuard }
