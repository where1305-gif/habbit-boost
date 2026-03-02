import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { AuthGuard } from '../features/auth/AuthGuard'
import { ErrorBoundary } from '../components/feedback/ErrorBoundary'

const LandingPage = lazy(() => import('../features/landing/LandingPage'))
const LoginPage = lazy(() => import('../features/auth/LoginPage'))
const SignupPage = lazy(() => import('../features/auth/SignupPage'))
const ForgotPasswordPage = lazy(() => import('../features/auth/ForgotPasswordPage'))
const OnboardingPage = lazy(() => import('../features/onboarding/OnboardingPage'))
const DashboardPage = lazy(() => import('../features/dashboard/DashboardPage'))
const AnalyticsPage = lazy(() => import('../features/analytics/AnalyticsPage'))
const AchievementsPage = lazy(() => import('../features/gamification/AchievementsPage'))
const ProfilePage = lazy(() => import('../features/profile/ProfilePage'))
const SettingsPage = lazy(() => import('../features/profile/SettingsPage'))
const ChallengePage = lazy(() => import('../features/challenges/ChallengePage'))
const PrivacyPolicyPage = lazy(() => import('../features/legal/PrivacyPolicyPage'))
const TermsPage = lazy(() => import('../features/legal/TermsPage'))
const DeleteAccountPage = lazy(() => import('../features/legal/DeleteAccountPage'))

function PageLoader() {
  return (
    <div className="min-h-[300px] flex flex-col items-center justify-center gap-3">
      <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl flex items-center justify-center animate-pulse">
        <svg className="w-5 h-5 text-white animate-spin" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
      <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Loading...</p>
    </div>
  )
}

function Page({ children, boundary }: { children: React.ReactNode; boundary: string }) {
  return (
    <ErrorBoundary boundary={boundary}>
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
    </ErrorBoundary>
  )
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Page boundary="landing"><LandingPage /></Page>,
  },
  {
    path: '/login',
    element: <Page boundary="login"><LoginPage /></Page>,
  },
  {
    path: '/signup',
    element: <Page boundary="signup"><SignupPage /></Page>,
  },
  {
    path: '/forgot-password',
    element: <Page boundary="forgot-password"><ForgotPasswordPage /></Page>,
  },
  {
    path: '/privacy',
    element: <Page boundary="privacy"><PrivacyPolicyPage /></Page>,
  },
  {
    path: '/terms',
    element: <Page boundary="terms"><TermsPage /></Page>,
  },
  {
    path: '/delete-account',
    element: <Page boundary="delete-account"><DeleteAccountPage /></Page>,
  },
  {
    path: '/onboarding',
    element: (
      <AuthGuard>
        <Page boundary="onboarding"><OnboardingPage /></Page>
      </AuthGuard>
    ),
  },
  {
    path: '/app',
    element: (
      <AuthGuard>
        <AppShell />
      </AuthGuard>
    ),
    children: [
      { index: true, element: <Page boundary="dashboard"><DashboardPage /></Page> },
      { path: 'analytics', element: <Page boundary="analytics"><AnalyticsPage /></Page> },
      { path: 'achievements', element: <Page boundary="achievements"><AchievementsPage /></Page> },
      { path: 'challenges', element: <Page boundary="challenges"><ChallengePage /></Page> },
      { path: 'profile', element: <Page boundary="profile"><ProfilePage /></Page> },
      { path: 'settings', element: <Page boundary="settings"><SettingsPage /></Page> },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
])
