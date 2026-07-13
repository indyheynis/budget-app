import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useCategoryChartData } from '@/hooks/useChartData'
import { formatEuro } from '@/lib/calculations'

interface CategoryPieChartProps {
  monthDate: Date
}

export function CategoryPieChart({ monthDate }: CategoryPieChartProps) {
  const data = useCategoryChartData(monthDate)

  if (data.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-[#475569]">
        Nog geen data
      </div>
    )
  }

  return (
    <div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 12 }}
            itemStyle={{ color: '#f1f5f9' }}
            formatter={(value) => [formatEuro(Number(value)), '']}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-3 flex flex-col gap-2">
        {data.map((entry, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-[#94a3b8]">{entry.name}</span>
            </div>
            <span className="text-sm font-semibold text-[#f1f5f9]">
              {formatEuro(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
