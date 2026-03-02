import { Link } from 'react-router-dom'
import { ArrowLeft, Trash2 } from 'lucide-react'

function DeleteAccountPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to HabitBoost
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
            <Trash2 className="w-5 h-5 text-red-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Delete Your Account</h1>
        </div>
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-10">Account & data deletion instructions for HabitBoost</p>

        <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Option 1: Delete from within the app (recommended)</h2>
            <p>The fastest way to delete your account is directly within HabitBoost:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Open HabitBoost and sign in to your account.</li>
              <li>Navigate to <strong>Profile</strong> &gt; <strong>Settings</strong>.</li>
              <li>Scroll to the <strong>Danger Zone</strong> section.</li>
              <li>Tap <strong>Delete Account</strong>.</li>
              <li>If you signed up with email/password, enter your password to confirm.</li>
              <li>Tap <strong>Delete Forever</strong> to permanently delete your account.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Option 2: Request deletion by email</h2>
            <p>
              If you cannot access the app or are unable to delete your account from within,
              you can request deletion by emailing us:
            </p>
            <div className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-4 my-4">
              <p className="font-medium text-gray-800 dark:text-gray-200 mb-1">Send an email to:</p>
              <a href="mailto:support@habitboost.app?subject=Account%20Deletion%20Request" className="text-brand-600 dark:text-brand-400 underline font-medium">
                support@habitboost.app
              </a>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Subject: Account Deletion Request
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Include the email address associated with your account.
              </p>
            </div>
            <p>
              We will verify your identity and process the deletion within <strong>7 business days</strong>.
              You will receive a confirmation email when the deletion is complete.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">What gets deleted</h2>
            <p>When your account is deleted, the following data is <strong>permanently removed</strong>:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Your user profile and email address</li>
              <li>All habits you created</li>
              <li>All completion records and history</li>
              <li>All daily reflections, mood logs, and notes</li>
              <li>All challenges and challenge progress</li>
              <li>All gamification data (XP, level, streaks, badges)</li>
              <li>Your Firebase Authentication account</li>
            </ul>
            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 rounded-xl p-4 mt-4">
              <p className="text-sm text-amber-800 dark:text-amber-300 font-medium">
                This action is permanent and cannot be undone. There is no way to recover your data after deletion.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Data retention after deletion</h2>
            <p>
              After deletion, all user data is immediately removed from our active database (Cloud Firestore).
              Automated database backups may retain encrypted copies for up to 30 days, after which they are
              permanently purged. No personal data is shared with third parties at any point.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Questions?</h2>
            <p>
              If you have any questions about account deletion or data handling, please contact us at:{' '}
              <a href="mailto:support@habitboost.app" className="text-brand-600 dark:text-brand-400 underline">
                support@habitboost.app
              </a>
            </p>
            <p>
              You can also review our{' '}
              <Link to="/privacy" className="text-brand-600 dark:text-brand-400 underline">Privacy Policy</Link>
              {' '}for more details on how we handle your data.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default DeleteAccountPage
