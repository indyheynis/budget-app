import type { WeekSummary } from '@/types'
import { formatEuro, formatEuroShort } from '@/lib/calculations'
import { useCountUp } from '@/hooks/useCountUp'

interface WeekBudgetCardProps {
  summary: WeekSummary
}

export function WeekBudgetCard({ summary }: WeekBudgetCardProps) {
  const { adjustedBudget, spent, remaining, isOverBudget } = summary
  const pct = adjustedBudget > 0 ? Math.min(1, spent / adjustedBudget) : 0

  const barGradient = isOverBudget
    ? 'linear-gradient(90deg, #f43f5e, #fb7185)'
    : pct < 0.7
      ? 'linear-gradient(90deg, #22c55e, #4ade80)'
      : pct < 0.9
        ? 'linear-gradient(90deg, #f59e0b, #fbbf24)'
        : 'linear-gradient(90deg, #ef4444, #f97316)'
  const glow = isOverBudget ? '#f43f5e' : pct < 0.7 ? '#22c55e' : pct < 0.9 ? '#f59e0b' : '#ef4444'

  const animatedAmount = useCountUp(Math.abs(remaining))
  const animatedPct = useCountUp(pct * 100)

  return (
    <div className="animate-pop-in relative overflow-hidden rounded-3xl p-[1.5px] shadow-2xl shadow-indigo-950/50">
      {/* animated gradient border/background */}
      <div className="animate-gradient-pan absolute inset-0 bg-[linear-gradient(120deg,#6366f1,#a855f7,#ec4899,#6366f1)] opacity-90" />

      <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[#0e1330]/85 p-5 backdrop-blur-xl">
        {/* shimmer sweep */}
        <div className="animate-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <p className="text-sm font-medium text-indigo-200/80">
          {isOverBudget ? 'Over budget deze week' : 'Beschikbaar deze week'}
        </p>
        <p
          className="mt-1 text-5xl font-extrabold tracking-tight tabular-nums"
          style={{ color: isOverBudget ? '#fb7185' : '#ffffff' }}
        >
          {formatEuro(animatedAmount)}
          {isOverBudget && <span className="ml-2 text-2xl font-bold text-rose-300">te veel</span>}
        </p>

        <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-3 rounded-full transition-[width] duration-700 ease-out"
            style={{
              width: `${Math.min(animatedPct, 100)}%`,
              backgroundImage: barGradient,
              boxShadow: `0 0 18px ${glow}`,
            }}
          />
        </div>

        <div className="mt-2.5 flex justify-between text-xs font-medium text-indigo-200/70">
          <span>{formatEuroShort(spent)} uitgegeven</span>
          <span>van {formatEuroShort(adjustedBudget)}</span>
        </div>
      </div>
    </div>
  )
}
