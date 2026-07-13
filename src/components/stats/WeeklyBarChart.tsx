import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts'
import { useWeeklyChartData } from '@/hooks/useChartData'
import { formatEuroShort } from '@/lib/calculations'

interface WeeklyBarChartProps {
  monthDate: Date
}

export function WeeklyBarChart({ monthDate }: WeeklyBarChartProps) {
  const { data, weeklyBudget } = useWeeklyChartData(monthDate)

  if (data.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-[#475569]">
        Nog geen data
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="weekBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
        <XAxis
          dataKey="week"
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
          formatter={(value) => [formatEuroShort(Number(value)), 'Uitgegeven']}
        />
        <ReferenceLine
          y={weeklyBudget}
          stroke="#6366f1"
          strokeDasharray="6 3"
          label={{ value: `Budget ${formatEuroShort(weeklyBudget)}`, position: 'insideTopRight', fill: '#6366f1', fontSize: 11 }}
        />
        <Bar dataKey="uitgegeven" fill="url(#weekBar)" radius={[6, 6, 0, 0]} maxBarSize={48} />
      </BarChart>
    </ResponsiveContainer>
  )
}
