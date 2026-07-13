import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useMonthHistoryChartData } from '@/hooks/useChartData'
import { formatEuroShort } from '@/lib/calculations'

export function MonthHistoryChart() {
  const data = useMonthHistoryChartData()

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="histSpent" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
        <XAxis
          dataKey="maand"
          tick={{ fill: '#94a3b8', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#94a3b8', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `€${v}`}
        />
        <Tooltip
          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
          labelStyle={{ color: '#94a3b8', fontSize: 12 }}
          itemStyle={{ color: '#f1f5f9' }}
          formatter={(value, name) => [
            formatEuroShort(Number(value)),
            name === 'uitgegeven' ? 'Uitgegeven' : 'Budget',
          ]}
        />
        <Legend
          formatter={(value) => (value === 'uitgegeven' ? 'Uitgegeven' : 'Budget')}
          wrapperStyle={{ color: '#94a3b8', fontSize: 12 }}
        />
        <Bar dataKey="budget" fill="#334155" radius={[4, 4, 0, 0]} maxBarSize={32} />
        <Bar dataKey="uitgegeven" fill="url(#histSpent)" radius={[4, 4, 0, 0]} maxBarSize={32} />
      </BarChart>
    </ResponsiveContainer>
  )
}
