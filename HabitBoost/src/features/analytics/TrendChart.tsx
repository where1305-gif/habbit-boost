import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { Card } from '../../components/ui/Card'
import { formatDate } from '../../lib/dateUtils'
import type { HabitCompletion } from '../../types'

interface TrendChartProps {
  completions: HabitCompletion[]
  days: string[]
  label: string
}

function TrendChart({ completions, days, label }: TrendChartProps) {
  const data = useMemo(() => {
    return days.map((day) => {
      const count = completions.filter((c) => c.date === day && c.completed).length
      return {
        date: formatDate(day, 'MMM d'),
        shortDate: formatDate(day, 'dd'),
        completions: count,
      }
    })
  }, [completions, days])

  return (
    <Card>
      <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4">{label}</h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="20%">
            <XAxis
              dataKey="shortDate"
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              width={20}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--tooltip-bg, #fff)',
                border: '1px solid var(--tooltip-border, #e5e7eb)',
                borderRadius: '12px',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              labelFormatter={(_, payload) => payload?.[0]?.payload?.date || ''}
              formatter={(value) => [`${value} completions`, '']}
              cursor={{ fill: 'rgba(13, 148, 136, 0.05)' }}
            />
            <Bar dataKey="completions" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0D9488" />
                <stop offset="100%" stopColor="#2DD4BF" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export { TrendChart }
