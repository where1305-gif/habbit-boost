import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Card } from '../../components/ui/Card'
import { useHabitStore } from '../../stores/habitStore'
import type { HabitCompletion } from '../../types'

const CATEGORY_COLORS: Record<string, string> = {
  Health: '#EF4444',
  Fitness: '#F97316',
  Learning: '#8B5CF6',
  Mindfulness: '#6366F1',
  Productivity: '#3B82F6',
  Finance: '#10B981',
  Creative: '#EC4899',
}

interface CategoryBreakdownProps {
  completions: HabitCompletion[]
  days: string[]
}

function CategoryBreakdown({ completions, days }: CategoryBreakdownProps) {
  const habits = useHabitStore((s) => s.habits)

  const data = useMemo(() => {
    const daysSet = new Set(days)
    const periodCompletions = completions.filter((c) => c.completed && daysSet.has(c.date))

    const habitCategoryMap: Record<string, string> = {}
    for (const h of habits) {
      habitCategoryMap[h.id] = h.category || h.tags?.[0] || 'Other'
    }

    const counts: Record<string, number> = {}
    for (const c of periodCompletions) {
      const cat = habitCategoryMap[c.habitId] || 'Other'
      counts[cat] = (counts[cat] || 0) + 1
    }

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count, fill: CATEGORY_COLORS[name] || '#94A3B8' }))
      .sort((a, b) => b.count - a.count)
  }, [completions, days, habits])

  if (data.length === 0) return null

  return (
    <Card padding="md">
      <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4">By Category</h3>
      <ResponsiveContainer width="100%" height={Math.max(120, data.length * 36)}>
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 8, top: 0, bottom: 0 }}>
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            width={90}
            tick={{ fontSize: 12, fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value: number | undefined) => [value ?? 0, 'Completions']}
            contentStyle={{
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={20}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}

export { CategoryBreakdown }
