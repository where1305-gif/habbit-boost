import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to HabitBoost
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-10">Last updated: February 24, 2026</p>

        <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">1. Introduction</h2>
            <p>
              HabitBoost ("we", "us", or "our") is a habit-tracking application that helps you build
              and maintain positive daily habits. This Privacy Policy explains what data we collect,
              why we collect it, and how we protect it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">2. Data We Collect</h2>
            <p>We collect the minimum data needed to provide the service:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Account data:</strong> Email address and password (hashed, never stored in plain text) used for authentication via Firebase Authentication.</li>
              <li><strong>Habit data:</strong> Habit names, descriptions, icons, categories, schedules, and completion records that you create within the app.</li>
              <li><strong>Gamification data:</strong> XP, streaks, badges, and challenge progress derived from your habit activity.</li>
              <li><strong>Reflections:</strong> Daily mood scores, notes, and wins you choose to record.</li>
              <li><strong>Device information:</strong> Browser type, operating system, and screen size for analytics and debugging purposes only.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">3. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To provide, maintain, and improve the HabitBoost service</li>
              <li>To authenticate your identity and secure your account</li>
              <li>To calculate statistics, streaks, and gamification progress</li>
              <li>To send optional reminder notifications that you configure</li>
              <li>To diagnose technical issues and improve app stability</li>
            </ul>
            <p>We do <strong>not</strong> sell, rent, or share your personal data with any third party for advertising or marketing purposes.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">4. Data Storage & Security</h2>
            <p>
              Your data is stored securely in Google Cloud Firestore, protected by Firebase Security Rules
              that ensure only you can read and write your own data. All data is transmitted over HTTPS.
              Passwords are handled by Firebase Authentication and are never accessible to us in plain text.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">5. Third-Party Services</h2>
            <p>HabitBoost uses the following third-party services:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Firebase Authentication:</strong> For secure sign-in and account management</li>
              <li><strong>Cloud Firestore:</strong> For data storage</li>
              <li><strong>Firebase Hosting:</strong> For serving the application</li>
            </ul>
            <p>
              These services are operated by Google and are subject to{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-brand-600 dark:text-brand-400 underline">
                Google's Privacy Policy
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">6. Data Retention</h2>
            <p>
              We retain your data for as long as your account is active. Completion history older than
              90 days may be summarized for performance. You can delete your account and all associated
              data at any time from the Settings page within the app.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">7. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Access</strong> your data at any time through the app</li>
              <li><strong>Correct</strong> your data by editing your habits, reflections, and profile</li>
              <li><strong>Delete</strong> your account and all associated data from Settings &gt; Delete Account</li>
              <li><strong>Request deletion</strong> externally by visiting our <Link to="/delete-account" className="text-brand-600 dark:text-brand-400 underline">Account Deletion page</Link></li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">8. Children's Privacy</h2>
            <p>
              HabitBoost is not directed at children under 13. We do not knowingly collect data from
              children under 13. If you believe a child has provided us with personal data, please
              contact us so we can delete it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of material
              changes by updating the "Last updated" date at the top of this page.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">10. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or your data, contact us at:{' '}
              <a href="mailto:support@habitboost.app" className="text-brand-600 dark:text-brand-400 underline">
                support@habitboost.app
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicyPage
