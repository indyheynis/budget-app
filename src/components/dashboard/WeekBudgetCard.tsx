import type { WeekSummary } from '@/types'
import { formatEuro, formatEuroShort } from '@/lib/calculations'

interface WeekBudgetCardProps {
  summary: WeekSummary
}

export function WeekBudgetCard({ summary }: WeekBudgetCardProps) {
  const { adjustedBudget, spent, remaining, isOverBudget } = summary
  const pct = adjustedBudget > 0 ? Math.min(1, spent / adjustedBudget) : 0

  const barColor = pct < 0.7 ? '#22c55e' : pct < 0.9 ? '#f59e0b' : '#ef4444'

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-5 border border-[#334155]">
      <p className="text-sm font-medium text-[#94a3b8]">
        {isOverBudget ? 'Over budget deze week' : 'Beschikbaar deze week'}
      </p>
      <p
        className="mt-1 text-4xl font-bold tracking-tight"
        style={{ color: isOverBudget ? '#ef4444' : '#f1f5f9' }}
      >
        {formatEuro(Math.abs(remaining))}
        {isOverBudget && <span className="ml-1 text-2xl text-[#ef4444]">te veel</span>}
      </p>

      <div className="mt-4 h-2 w-full rounded-full bg-[#334155]">
        <div
          className="h-2 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(pct * 100, 100)}%`, backgroundColor: barColor }}
        />
      </div>

      <div className="mt-2 flex justify-between text-xs text-[#94a3b8]">
        <span>{formatEuroShort(spent)} uitgegeven</span>
        <span>van {formatEuroShort(adjustedBudget)}</span>
      </div>
    </div>
  )
}
