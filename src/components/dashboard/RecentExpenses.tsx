import { useBudgetStore } from '@/store'
import { Badge } from '@/components/ui/Badge'
import { CategoryIcon } from '@/components/ui/CategoryIcon'
import { formatEuro } from '@/lib/calculations'
import { formatDisplayDate } from '@/lib/dateUtils'

export function RecentExpenses() {
  const entries = useBudgetStore((s) => s.entries)
  const openEditExpense = useBudgetStore((s) => s.openEditExpense)

  const recent = [...entries]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 5)

  if (recent.length === 0) return null

  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold text-[#94a3b8] uppercase tracking-wider">
        Recent
      </h2>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl divide-y divide-white/[0.06]">
        {recent.map((e, i) => (
          <button
            key={e.id}
            onClick={() => openEditExpense(e.id)}
            className="animate-fade-slide-up flex w-full items-center gap-3 px-4 py-3 text-left transition-colors active:bg-white/[0.06]"
            style={{ '--stagger': i } as React.CSSProperties}
          >
            <CategoryIcon category={e.category} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-semibold text-[#f1f5f9]">
                {e.description || '—'}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-[#64748b]">{formatDisplayDate(e.date)}</span>
                <Badge category={e.category} />
              </div>
            </div>
            <span className="shrink-0 text-sm font-bold text-[#f1f5f9] tabular-nums">
              {formatEuro(e.amount)}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
