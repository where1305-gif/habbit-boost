import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Sun, Moon, Shield, Trash2, ExternalLink,
  Mail, FileText, HelpCircle, AlertTriangle,
} from 'lucide-react'
import { toast } from 'sonner'
import { deleteUser, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth'
import { doc, collection, query, where, getDocs, writeBatch } from 'firebase/firestore'
import { PageContainer } from '../../components/layout/PageContainer'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { useUIStore } from '../../stores/uiStore'
import { useAuthStore } from '../../stores/authStore'
import { db } from '../../lib/firebase'
import { cn } from '../../lib/cn'
import { logError } from '../../lib/logger'

const SUPPORT_EMAIL = 'support@habitboost.app'

function SettingsPage() {
  const { theme, setTheme } = useUIStore()
  const { user, signOutUser } = useAuthStore()
  const navigate = useNavigate()

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  const themeOptions = [
    { value: 'light' as const, icon: Sun, label: 'Light' },
    { value: 'dark' as const, icon: Moon, label: 'Dark' },
  ]

  async function handleDeleteAccount() {
    if (!user) return
    setIsDeleting(true)
    setDeleteError('')

    try {
      if (user.providerData[0]?.providerId === 'password' && deletePassword) {
        const credential = EmailAuthProvider.credential(user.email!, deletePassword)
        await reauthenticateWithCredential(user, credential)
      }

      const batch = writeBatch(db)
      const uid = user.uid

      const habitsSnap = await getDocs(query(collection(db, 'habits'), where('userId', '==', uid)))
      habitsSnap.docs.forEach((d) => batch.delete(d.ref))

      const completionsSnap = await getDocs(query(collection(db, 'completions'), where('userId', '==', uid)))
      completionsSnap.docs.forEach((d) => batch.delete(d.ref))

      const reflectionsSnap = await getDocs(query(collection(db, 'reflections'), where('userId', '==', uid)))
      reflectionsSnap.docs.forEach((d) => batch.delete(d.ref))

      const challengesSnap = await getDocs(query(collection(db, 'challenges'), where('userId', '==', uid)))
      challengesSnap.docs.forEach((d) => batch.delete(d.ref))

      batch.delete(doc(db, 'userStats', uid))
      batch.delete(doc(db, 'users', uid))

      await batch.commit()
      await deleteUser(user)

      toast.success('Account deleted successfully')
      navigate('/')
    } catch (err) {
      const msg = err instanceof Error ? err.message : ''
      if (msg.includes('requires-recent-login') || msg.includes('auth/requires-recent-login')) {
        setDeleteError('Please enter your password to confirm deletion.')
      } else if (msg.includes('wrong-password') || msg.includes('auth/wrong-password') || msg.includes('auth/invalid-credential')) {
        setDeleteError('Incorrect password. Please try again.')
      } else {
        setDeleteError('Failed to delete account. Please try again or contact support.')
        logError(err, { action: 'delete_account', feature: 'settings', userId: user?.uid })
      }
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <PageContainer maxWidth="sm">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <Link
          to="/app/profile"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Profile
        </Link>

        {/* Appearance */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">Appearance</h3>
          <Card padding="md">
            <div className="flex gap-3">
              {themeOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setTheme(opt.value)}
                  className={cn(
                    'flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all min-h-[72px]',
                    theme === opt.value
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-400'
                      : 'border-gray-100 dark:border-slate-700 hover:border-gray-200 active:border-gray-300',
                  )}
                >
                  <opt.icon className={cn('w-6 h-6', theme === opt.value ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400')} />
                  <span className={cn('text-sm font-medium', theme === opt.value ? 'text-brand-700 dark:text-brand-300' : 'text-gray-600 dark:text-gray-400')}>
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Account */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">Account</h3>
          <Card padding="md" className="space-y-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-gray-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Email</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-slate-800 pt-4">
              <Button variant="outline" className="w-full min-h-[44px]" onClick={signOutUser}>
                Sign Out
              </Button>
            </div>
          </Card>
        </div>

        {/* Legal & Support */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">Legal & Support</h3>
          <Card padding="none" className="divide-y divide-gray-100 dark:divide-slate-800">
            <Link
              to="/privacy"
              className="flex items-center gap-3 px-4 py-3.5 min-h-[52px] hover:bg-gray-50 dark:hover:bg-slate-800/50 active:bg-gray-100 dark:active:bg-slate-800 transition-colors"
            >
              <FileText className="w-5 h-5 text-gray-400 shrink-0" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex-1">Privacy Policy</span>
              <ExternalLink className="w-4 h-4 text-gray-300 dark:text-gray-600" />
            </Link>
            <Link
              to="/terms"
              className="flex items-center gap-3 px-4 py-3.5 min-h-[52px] hover:bg-gray-50 dark:hover:bg-slate-800/50 active:bg-gray-100 dark:active:bg-slate-800 transition-colors"
            >
              <HelpCircle className="w-5 h-5 text-gray-400 shrink-0" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex-1">Terms of Service</span>
              <ExternalLink className="w-4 h-4 text-gray-300 dark:text-gray-600" />
            </Link>
            <Link
              to="/delete-account"
              className="flex items-center gap-3 px-4 py-3.5 min-h-[52px] hover:bg-gray-50 dark:hover:bg-slate-800/50 active:bg-gray-100 dark:active:bg-slate-800 transition-colors"
            >
              <Trash2 className="w-5 h-5 text-gray-400 shrink-0" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex-1">Account deletion & data</span>
              <ExternalLink className="w-4 h-4 text-gray-300 dark:text-gray-600" />
            </Link>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="flex items-center gap-3 px-4 py-3.5 min-h-[52px] hover:bg-gray-50 dark:hover:bg-slate-800/50 active:bg-gray-100 dark:active:bg-slate-800 transition-colors"
            >
              <Mail className="w-5 h-5 text-gray-400 shrink-0" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex-1">Contact Support</span>
              <ExternalLink className="w-4 h-4 text-gray-300 dark:text-gray-600" />
            </a>
          </Card>
        </div>

        {/* Data & Privacy */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">Your Data</h3>
          <Card padding="md">
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              HabitBoost stores your habit data, completions, reflections, and gamification progress securely in Firebase.
              Your data is never shared with third parties. You can delete your account and all associated data at any time.
            </p>
          </Card>
        </div>

        {/* Danger zone */}
        <div>
          <h3 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-3">Danger Zone</h3>
          <Card padding="md" className="border-red-100 dark:border-red-900/30">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <Trash2 className="w-5 h-5 text-red-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Delete Account</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Permanently delete your account and all data</p>
                </div>
              </div>
              <Button
                variant="danger"
                size="sm"
                className="shrink-0 min-h-[40px]"
                onClick={() => { setShowDeleteModal(true); setDeleteError(''); setDeletePassword('') }}
              >
                Delete
              </Button>
            </div>
          </Card>
        </div>

        <p className="text-center text-[11px] text-gray-400 dark:text-gray-600 pb-4">
          HabitBoost v1.0.0
        </p>
      </motion.div>

      {/* Delete Account Confirmation Modal */}
      <Modal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        size="sm"
      >
        <div className="text-center">
          <div className="w-14 h-14 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-7 h-7 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Delete Account?</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-5">
            This will permanently delete your account and all your data including habits, completions, streaks, badges, and reflections. This action cannot be undone.
          </p>

          {user?.providerData[0]?.providerId === 'password' && (
            <div className="mb-4">
              <Input
                type="password"
                label="Confirm your password"
                placeholder="Enter your password"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                error={deleteError}
              />
            </div>
          )}

          {deleteError && user?.providerData[0]?.providerId !== 'password' && (
            <p className="text-sm text-red-600 dark:text-red-400 mb-4">{deleteError}</p>
          )}

          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1 min-h-[44px]"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              className="flex-1 min-h-[44px]"
              onClick={handleDeleteAccount}
              isLoading={isDeleting}
            >
              Delete Forever
            </Button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  )
}

export default SettingsPage
