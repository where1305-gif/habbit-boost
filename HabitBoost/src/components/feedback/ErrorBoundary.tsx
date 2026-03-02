import { Component, type ReactNode, type ErrorInfo } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Button } from '../ui/Button'
import { logError } from '../../lib/logger'

interface Props {
  children: ReactNode
  fallback?: ReactNode
  boundary?: string
}

interface State {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logError(error, {
      component: this.props.boundary ?? 'ErrorBoundary',
      action: 'component_crash',
      route: typeof window !== 'undefined' ? window.location.pathname : undefined,
      extra: { componentStack: info.componentStack?.slice(0, 500) },
    })
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null })
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback

      return (
        <div className="min-h-[400px] flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">This page ran into a problem</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              You can try again or reload the page. If it keeps happening, try again later.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button variant="secondary" onClick={this.handleRetry}>Try Again</Button>
              <Button onClick={this.handleReload}>
                <RefreshCw className="w-4 h-4" /> Reload
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export { ErrorBoundary }
