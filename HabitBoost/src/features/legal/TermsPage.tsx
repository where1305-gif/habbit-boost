import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function TermsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to HabitBoost
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-10">Last updated: February 24, 2026</p>

        <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">1. Acceptance of Terms</h2>
            <p>
              By creating an account or using HabitBoost ("the Service"), you agree to these Terms of Service.
              If you do not agree, please do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">2. Description of Service</h2>
            <p>
              HabitBoost is a personal habit-tracking application that allows you to create habits,
              track daily progress, build streaks, participate in challenges, and reflect on your growth.
              The Service is provided free of charge.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">3. User Accounts</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>You must provide a valid email address and create a password to use the Service.</li>
              <li>You are responsible for maintaining the security of your account credentials.</li>
              <li>You must not share your account with others or create multiple accounts.</li>
              <li>You must be at least 13 years old to use the Service.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">4. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Use the Service for any illegal or unauthorized purpose</li>
              <li>Attempt to gain unauthorized access to the Service or its systems</li>
              <li>Transmit malicious code, spam, or harmful content</li>
              <li>Interfere with or disrupt the integrity of the Service</li>
              <li>Scrape, copy, or extract data from the Service by automated means</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">5. Your Content</h2>
            <p>
              You retain ownership of the content you create (habit names, reflections, notes). By using
              the Service, you grant us a limited license to store and process this content solely for
              the purpose of providing the Service to you.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">6. Data & Privacy</h2>
            <p>
              Your use of the Service is also governed by our{' '}
              <Link to="/privacy" className="text-brand-600 dark:text-brand-400 underline">Privacy Policy</Link>,
              which describes how we collect, use, and protect your data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">7. Account Deletion</h2>
            <p>
              You may delete your account at any time through Settings &gt; Delete Account within the app.
              Account deletion permanently removes all your data, including habits, completions, streaks,
              badges, reflections, and challenges. This action cannot be undone.
            </p>
            <p>
              You may also request account deletion externally by visiting our{' '}
              <Link to="/delete-account" className="text-brand-600 dark:text-brand-400 underline">Account Deletion page</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">8. Service Availability</h2>
            <p>
              We strive to keep HabitBoost available at all times but do not guarantee uninterrupted access.
              We may temporarily suspend the Service for maintenance, updates, or circumstances beyond our control.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">9. Disclaimer of Warranties</h2>
            <p>
              The Service is provided "as is" without warranties of any kind, express or implied. We do not
              guarantee that the Service will be error-free, secure, or meet your specific requirements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">10. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, HabitBoost shall not be liable for any indirect,
              incidental, special, or consequential damages arising from your use of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">11. Changes to Terms</h2>
            <p>
              We may modify these Terms at any time. Continued use of the Service after changes
              constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">12. Contact</h2>
            <p>
              Questions about these Terms? Contact us at:{' '}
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

export default TermsPage
