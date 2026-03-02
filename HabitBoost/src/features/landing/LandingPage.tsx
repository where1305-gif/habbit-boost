import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles, CheckCircle2, Flame, Trophy, BarChart3, Moon, Star,
  ArrowRight, Zap, Shield, Target,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { useAuthStore } from '../../stores/authStore'

const features = [
  { icon: CheckCircle2, title: 'Track daily habits', description: 'Simple check-ins that take seconds, not minutes. Build your routine effortlessly.' },
  { icon: Flame, title: 'Build streaks', description: 'Watch your consistency grow with visual streak counters and freeze protection.' },
  { icon: Trophy, title: 'Earn achievements', description: 'Unlock badges and level up as you build lasting habits. Stay motivated.' },
  { icon: BarChart3, title: 'See your progress', description: 'Beautiful charts and heatmaps that make your invisible effort visible.' },
  { icon: Zap, title: 'Stay motivated', description: 'Smart insights, encouraging messages, and identity-based prompts.' },
  { icon: Moon, title: 'Dark mode', description: 'Easy on the eyes, day or night. Seamlessly adapts to your preference.' },
]

const steps = [
  { number: '01', title: 'Create habits', description: 'Pick from suggestions or create your own. Set frequency, goals, and categories.' },
  { number: '02', title: 'Check in daily', description: 'One tap to complete. Track your progress in under 30 seconds.' },
  { number: '03', title: 'Watch yourself grow', description: 'Earn XP, unlock badges, and see your consistency climb over time.' },
]

const testimonials = [
  { name: 'Sarah K.', role: 'Designer', quote: "Finally a habit tracker that doesn't feel like a chore. The gamification keeps me coming back.", avatar: 'S' },
  { name: 'Michael R.', role: 'Engineer', quote: "Clean, fast, and motivating. I've maintained a 45-day streak and counting.", avatar: 'M' },
  { name: 'Priya T.', role: 'Student', quote: 'The onboarding made it so easy to start. Love the progress visualizations.', avatar: 'P' },
]

function LandingPage() {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-gray-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-600 rounded-xl flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-gray-900 dark:text-white">HabitBoost</span>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <Link to="/app">
                <Button size="md">Open App <ArrowRight className="w-4 h-4" /></Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="md">Log in</Button>
                </Link>
                <Link to="/signup">
                  <Button size="md">Get Started Free</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 via-transparent to-violet-50/30 dark:from-brand-950/20 dark:to-violet-950/10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 rounded-full text-sm font-medium mb-6 border border-brand-100 dark:border-brand-800">
              <Star className="w-4 h-4 fill-current" />
              Free to use, forever
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight text-balance">
              Build habits that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400">
                actually stick
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto text-balance">
              The habit tracker that makes consistency feel rewarding. Track progress, build streaks, and watch yourself grow — one day at a time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/signup">
                <Button size="lg" className="px-8 shadow-lg shadow-brand-600/20">
                  Start Free <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="#features">
                <Button variant="secondary" size="lg" className="px-8">
                  See how it works
                </Button>
              </a>
            </div>

            <div className="flex items-center justify-center gap-6 mt-10 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-brand-600" />
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-brand-600" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Target className="w-4 h-4 text-brand-600" />
                <span>2-min setup</span>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-16 max-w-4xl mx-auto"
          >
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1" />
                <div className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-slate-800 text-xs text-gray-400">habitboost.app</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Current Streak', value: '14 days', icon: '🔥', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                  { label: 'Level', value: 'Level 5', icon: '⭐', bg: 'bg-brand-50 dark:bg-brand-900/20' },
                  { label: "Today's Score", value: '4/6 done', icon: '📊', bg: 'bg-violet-50 dark:bg-violet-900/20' },
                ].map((stat) => (
                  <div key={stat.label} className={`${stat.bg} rounded-xl p-4`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{stat.icon}</span>
                      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{stat.label}</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {[
                  { title: 'Morning meditation', icon: '🧘', done: true },
                  { title: 'Read 20 minutes', icon: '📖', done: true },
                  { title: 'Gym workout', icon: '🏋️', done: true },
                  { title: 'Drink 8 glasses of water', icon: '💧', done: true },
                  { title: 'Journal', icon: '✍️', done: false },
                  { title: 'Review goals', icon: '🎯', done: false },
                ].map((habit) => (
                  <div
                    key={habit.title}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                      habit.done
                        ? 'bg-brand-50/50 dark:bg-brand-900/10 border-brand-100 dark:border-brand-800/30'
                        : 'bg-gray-50 dark:bg-slate-800 border-gray-100 dark:border-slate-700'
                    }`}
                  >
                    <span className="text-lg">{habit.icon}</span>
                    <span className={`flex-1 text-sm font-medium ${habit.done ? 'text-gray-400 line-through' : 'text-gray-800 dark:text-gray-200'}`}>
                      {habit.title}
                    </span>
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                      habit.done ? 'bg-brand-600 text-white' : 'border-2 border-gray-200 dark:border-slate-600'
                    }`}>
                      {habit.done && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-28 bg-gray-50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything you need to build lasting habits
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Designed to make consistency feel rewarding, not like a chore.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">How it works</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Three simple steps to a better you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold mx-auto mb-5 shadow-lg shadow-brand-500/20">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-28 bg-gray-50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Loved by habit builders</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-slate-800 shadow-sm"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm mb-5 leading-relaxed italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to boost your habits?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Join thousands building better habits. Free forever, no credit card needed.
            </p>
            <Link to="/signup">
              <Button size="lg" className="px-10 shadow-lg shadow-brand-600/20">
                Start Free Today <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-brand-500 to-brand-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm text-gray-900 dark:text-white">HabitBoost</span>
          </div>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} HabitBoost. Build better habits.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
