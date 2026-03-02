import { useState } from 'react'
import { Link } from 'react-router-dom'
import { sendPasswordResetEmail } from 'firebase/auth'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, AlertCircle, CheckCircle2 } from 'lucide-react'
import { auth } from '../../lib/firebase'
import { logError } from '../../lib/logger'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError('Please enter your email address')
      return
    }
    setError('')
    setIsLoading(true)
    try {
      const actionCodeSettings = {
        url: `${window.location.origin}/login`,
        handleCodeInApp: true,
      }
      await sendPasswordResetEmail(auth, trimmed, actionCodeSettings)
      setSent(true)
    } catch (err: unknown) {
      logError(err, { action: 'forgot_password', feature: 'auth' })
      const fireErr = err as { code?: string; message?: string }
      if (fireErr.code === 'auth/invalid-email') {
        setError('Please enter a valid email address')
      } else if (fireErr.code === 'auth/user-not-found') {
        setError('No account found for this email. You can sign up instead.')
      } else {
        const msg = err instanceof Error ? err.message.replace('Firebase: ', '') : 'Failed to send reset email'
        setError(msg)
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 via-white to-brand-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-800 p-8">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to login
          </Link>

          {sent ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Check your email</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">
                We sent a password reset link to <strong className="text-gray-700 dark:text-gray-200">{email.trim()}</strong>
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mb-6">
                If you don&apos;t see it, check spam or other folders.
              </p>
              <Link to="/login">
                <Button variant="secondary" className="w-full">Back to Sign In</Button>
              </Link>
            </motion.div>
          ) : (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-brand-50 dark:bg-brand-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-brand-600 dark:text-brand-400" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Reset password</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Enter your email and we'll send you a reset link</p>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-5 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm flex items-center gap-2 border border-red-100 dark:border-red-800/30"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
                <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                  Send Reset Link
                </Button>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default ForgotPasswordPage
